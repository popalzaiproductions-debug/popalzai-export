import Meta from '../components/Meta'
import About from '../sections/About'
import AboutMore from '../sections/AboutMore'

export default function AboutPage() {
  return (
    <>
      <Meta path="/about" />
      <About level={1} />
      <AboutMore />
    </>
  )
}
