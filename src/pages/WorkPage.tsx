import Meta from '../components/Meta'
import Work from '../sections/Work'
import Testimonials from '../sections/Testimonials'

export default function WorkPage() {
  return (
    <>
      <Meta path="/work" />
      <Work level={1} />
      <Testimonials tone="dim" />
    </>
  )
}
