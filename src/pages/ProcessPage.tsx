import Meta from '../components/Meta'
import Process from '../sections/Process'
import ProcessQuestions from '../sections/ProcessQuestions'

export default function ProcessPage() {
  return (
    <>
      <Meta path="/process" />
      <Process level={1} />
      <ProcessQuestions />
    </>
  )
}
