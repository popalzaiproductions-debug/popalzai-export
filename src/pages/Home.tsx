import Meta from '../components/Meta'
import Hero from '../sections/Hero'
import ClientsBand from '../sections/ClientsBand'
import Manifesto from '../sections/Manifesto'
import Services from '../sections/Services'
import OnSite from '../sections/OnSite'
import Work from '../sections/Work'
import Process from '../sections/Process'
import SampleMakerTeaser from '../sections/SampleMakerTeaser'
import FAQ from '../sections/FAQ'

export default function Home() {
  return (
    <>
      <Meta path="/" />
      <Hero />
      <ClientsBand />
      <Manifesto index="01" />
      <Services index="02" />
      <OnSite preview index="03" />
      <Work preview index="04" />
      <Process compact index="05" />
      <SampleMakerTeaser index="06" />
      <FAQ index="07" />
    </>
  )
}
