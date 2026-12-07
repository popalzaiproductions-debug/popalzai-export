/**
 * Popalzai sample maker — entries into a Google Sheet, artwork into Drive.
 *
 * Paste this into Extensions → Apps Script on the Sheet that should collect
 * entries, then Deploy → New deployment → Web app (Execute as: Me, Who has
 * access: Anyone). The site posts every "Download my mock" to the web app URL
 * that deployment gives you. Full steps: tools/google-sheet/README.md.
 *
 * Each entry becomes one row. The header row is written the first time an
 * entry arrives, so the Sheet can start completely empty.
 *
 * Right after an entry is saved, the site sends a second post with the
 * artwork the entrant uploaded and the mock they downloaded. Both are saved
 * to a Drive folder and linked in that entry's row.
 */

/** Tab the rows go into. Created if it doesn't exist. */
const SHEET_NAME = 'Entries';

/** Drive folder the artwork and mocks go into. Created in My Drive if missing. */
const FOLDER_NAME = 'Sample maker artwork';

/**
 * An email per entry, like Formspree used to send. Leave empty ('') to turn
 * it off. Personal Google accounts can send about 100 of these a day.
 */
const NOTIFY_EMAIL = 'majid@popalzaiproduction.com';

/** [key the site sends, column heading] — in column order. */
const COLUMNS = [
  ['timestamp', 'Received'],
  ['email', 'Email'],
  ['name', 'Name'],
  ['quantity', 'Quantity'],
  ['garment', 'Garment'],
  ['side', 'Side'],
  ['fit', 'Fit / crown'],
  ['colour', 'Colour'],
  ['method', 'Method'],
  ['text', 'Text'],
  ['typeface', 'Typeface'],
  ['widthCm', 'Width (cm)'],
  ['heightCm', 'Height (cm)'],
  ['positionCm', 'Position (cm)'],
  ['artworkSupplied', 'Artwork uploaded'],
  ['notes', 'Notes'],
  // Filled by the follow-up post, never by the entry itself.
  ['artwork', 'Artwork file'],
  ['mock', 'Mock'],
  ['entryId', 'Entry ID'],
];

/** Columns the script fills in itself; they stay out of the alert email. */
const SCRIPT_COLUMNS = ['artwork', 'mock', 'entryId'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ENTRY_ID_RE = /^[A-Za-z0-9-]{8,64}$/;
/** Anyone can post to a public web app, so nothing is stored at any length. */
const MAX_LEN = 500;
/** Per file, after decoding. The site resizes artwork well below this. */
const MAX_FILE_BYTES = 10 * 1024 * 1024;
/** Files are only accepted for an entry this recent, and only once. */
const FILES_WINDOW_MS = 30 * 60 * 1000;

const IMAGE_TYPES = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
};

function doPost(e) {
  let data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return reply({ ok: false, error: 'bad-request' });
  }

  if (data.kind === 'files') return saveFiles(data);

  const email = String(data.email || '').trim();
  if (!EMAIL_RE.test(email)) return reply({ ok: false, error: 'email' });

  const entryId = ENTRY_ID_RE.test(String(data.entryId || '')) ? String(data.entryId) : '';

  const row = COLUMNS.map(function (col) {
    const key = col[0];
    if (key === 'timestamp') return new Date();
    if (key === 'email') return clean(email);
    if (key === 'entryId') return entryId;
    if (key === 'artwork' || key === 'mock') return '';
    return clean(data[key]);
  });

  // Two entries landing at the same moment must not both write the same row.
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet().appendRow(row);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAIL) {
    try {
      const lines = [];
      COLUMNS.forEach(function (col, i) {
        if (i === 0 || SCRIPT_COLUMNS.indexOf(col[0]) !== -1) return;
        lines.push(col[1] + ': ' + (row[i] || '—'));
      });
      lines.push('');
      lines.push('Artwork and mock (linked in the Sheet a few seconds after this email): ' +
        SpreadsheetApp.getActiveSpreadsheet().getUrl());
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: email,
        subject: 'Sample maker — ' + (data.garment || 'new entry') + ' — ' + email,
        body: lines.join('\n'),
      });
    } catch (err) {
      // The row is saved; a failed notification (daily quota) must not fail the entry.
    }
  }

  return reply({ ok: true });
}

/**
 * The follow-up post: { kind: 'files', entryId, artwork, mock }, where artwork
 * and mock are image data URLs (artwork is empty for text-only designs).
 *
 * Only accepted for an entry that exists, arrived in the last half hour and
 * has no files yet, so the public URL can't be used to fill the Drive.
 */
function saveFiles(data) {
  const entryId = String(data.entryId || '');
  if (!ENTRY_ID_RE.test(entryId)) return reply({ ok: false, error: 'entry' });

  const sheet = getSheet();
  const found = findEntry(sheet, entryId);
  if (!found) return reply({ ok: false, error: 'entry' });

  const received = found.values[col('timestamp') - 1];
  if (!(received instanceof Date) || Date.now() - received.getTime() > FILES_WINDOW_MS) {
    return reply({ ok: false, error: 'expired' });
  }
  if (found.values[col('artwork') - 1] || found.values[col('mock') - 1]) {
    return reply({ ok: false, error: 'done' });
  }

  const artwork = toBlob(data.artwork);
  const mock = toBlob(data.mock);
  if (artwork === false || mock === false) return reply({ ok: false, error: 'file' });
  if (!artwork && !mock) return reply({ ok: false, error: 'file' });

  const email = String(found.values[col('email') - 1] || '').replace(/[\\/:*?"<>|]/g, '');
  const stamp = Utilities.formatDate(received, Session.getScriptTimeZone(), 'yyyy-MM-dd HHmm');
  const folder = getFolder();

  const links = {};
  if (artwork) {
    links.artwork = folder
      .createFile(artwork.blob.setName(stamp + ' ' + email + ' artwork.' + artwork.ext))
      .getUrl();
  }
  if (mock) {
    links.mock = folder
      .createFile(mock.blob.setName(stamp + ' ' + email + ' mock.' + mock.ext))
      .getUrl();
  }

  // Look the row up again under the lock: rows may have moved while the
  // files were saving (someone sorting the Sheet, say).
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const now = findEntry(sheet, entryId);
    if (now) {
      if (links.artwork) setLink(sheet.getRange(now.row, col('artwork')), 'View artwork', links.artwork);
      if (links.mock) setLink(sheet.getRange(now.row, col('mock')), 'View mock', links.mock);
    }
  } finally {
    lock.releaseLock();
  }

  return reply({ ok: true });
}

/** Visiting the URL in a browser shows this — a quick way to check it's live. */
function doGet() {
  return reply({ ok: true, service: 'popalzai-sample-maker-entries' });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(function (c) { return c[1]; }));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
    return sheet;
  }
  // A Sheet made before a column was added gets the new headings once.
  const header = sheet.getRange(1, 1, 1, COLUMNS.length);
  const current = header.getValues()[0];
  if (current.some(function (v, i) { return v === '' && COLUMNS[i]; })) {
    header.setValues([COLUMNS.map(function (c, i) { return current[i] || c[1]; })]);
    header.setFontWeight('bold');
  }
  return sheet;
}

/** 1-based column number for a key in COLUMNS. */
function col(key) {
  for (let i = 0; i < COLUMNS.length; i++) if (COLUMNS[i][0] === key) return i + 1;
  throw new Error('No column ' + key);
}

/** The row holding this entry ID, with its values, or null. */
function findEntry(sheet, entryId) {
  const last = sheet.getLastRow();
  if (last < 2) return null;
  const cell = sheet
    .getRange(2, col('entryId'), last - 1, 1)
    .createTextFinder(entryId)
    .matchEntireCell(true)
    .findNext();
  if (!cell) return null;
  const row = cell.getRow();
  return { row: row, values: sheet.getRange(row, 1, 1, COLUMNS.length).getValues()[0] };
}

/**
 * An image data URL as { blob, ext }, null if empty, or false if it isn't an
 * image we accept.
 */
function toBlob(dataUrl) {
  if (!dataUrl) return null;
  const s = String(dataUrl);
  const comma = s.indexOf(',');
  const m = /^data:([a-z+\/.-]+)((?:;[^;,]*)*)$/i.exec(comma === -1 ? '' : s.slice(0, comma));
  if (!m) return false;
  const type = m[1].toLowerCase();
  const ext = IMAGE_TYPES[type];
  if (!ext) return false;
  const payload = s.slice(comma + 1);
  const isBase64 = /;base64$/i.test(m[2]);
  // Base64 is 4 characters per 3 bytes; check before decoding anything big.
  if (payload.length > (isBase64 ? MAX_FILE_BYTES * 4 / 3 + 4 : MAX_FILE_BYTES)) return false;
  let bytes;
  try {
    bytes = isBase64
      ? Utilities.base64Decode(payload)
      : Utilities.newBlob(decodeURIComponent(payload)).getBytes();
  } catch (err) {
    return false;
  }
  if (!bytes.length || bytes.length > MAX_FILE_BYTES) return false;
  return { blob: Utilities.newBlob(bytes, type), ext: ext };
}

function getFolder() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('FOLDER_ID');
  if (id) {
    try {
      const f = DriveApp.getFolderById(id);
      if (!f.isTrashed()) return f;
    } catch (err) {
      // Deleted or no longer ours: make a new one below.
    }
  }
  const existing = DriveApp.getRootFolder().getFoldersByName(FOLDER_NAME);
  const folder = existing.hasNext() ? existing.next() : DriveApp.createFolder(FOLDER_NAME);
  props.setProperty('FOLDER_ID', folder.getId());
  return folder;
}

function setLink(range, label, url) {
  range.setRichTextValue(SpreadsheetApp.newRichTextValue().setText(label).setLinkUrl(url).build());
}

/**
 * Text as it will sit in a cell. Capped in length, and anything starting with
 * = + - or @ is prefixed with an apostrophe: otherwise Sheets runs it as a
 * formula, and a public form is exactly where someone would try that.
 */
function clean(value) {
  if (value === undefined || value === null) return '';
  let s = String(value).slice(0, MAX_LEN);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run this once from the editor (select it, then Run) after pasting the new
 * code: it asks for the Drive permission and makes the folder, so the first
 * real entry doesn't have to.
 */
function setUp() {
  getSheet();
  Logger.log('Artwork folder: ' + getFolder().getUrl());
}
