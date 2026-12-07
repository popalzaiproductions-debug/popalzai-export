import Meta from '../components/Meta'
import CategoryPage from '../sections/CategoryPage'

/** Any of the category pages in `categoryPages` (site.ts). */
export default function CategoryRoute({ path }: { path: string }) {
  return (
    <>
      <Meta path={path} />
      <CategoryPage path={path} />
    </>
  )
}
