import Meta from '../components/Meta'
import Work from '../sections/Work'
import Testimonials from '../sections/Testimonials'
import WorkSectors from '../sections/WorkSectors'

export default function WorkPage() {
  return (
    <>
      <Meta path="/work" />
      <Work level={1} />
      <WorkSectors />
      <Testimonials tone="dim" />
    </>
  )
}
