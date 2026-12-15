import Meta from '../components/Meta'
import Hero from '../sections/Hero'
import TwoWays from '../sections/TwoWays'
import ClientsBand from '../sections/ClientsBand'
import Testimonials from '../sections/Testimonials'
import OnePlace from '../sections/OnePlace'
import Manifesto from '../sections/Manifesto'
import Services from '../sections/Services'
import OnSite from '../sections/OnSite'
import Work from '../sections/Work'
import Process from '../sections/Process'
import FAQ from '../sections/FAQ'

export default function Home() {
  return (
    <>
      <Meta path="/" />
      <Hero />
      <TwoWays />
      <ClientsBand />
      <OnePlace />
      <Testimonials tone="dim" />
      <Manifesto index="01" />
      <Services index="02" />
      <OnSite preview index="03" />
      <Work preview index="04" />
      <Process compact index="05" />
      <FAQ index="06" />
    </>
  )
}
