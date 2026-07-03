import SEO from '../components/SEO'
import StructuredData from '../components/StructuredData'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Services from '../components/Services'
import About from '../components/About'
import WhyChooseUs from '../components/WhyChooseUs'
import Projects from '../components/Projects'
import Gallery from '../components/Gallery'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Contact from '../components/Contact'
import MapEmbed from '../components/MapEmbed'

export default function Home() {
  return (
    <>
      <SEO
        title="Bespoke Kitchens, Wardrobes & Interiors"
        description="QuickFit Kitchen & Bedroom Limited designs and installs bespoke kitchens, fitted wardrobes, media walls, feature walls and premium flooring across the UK. Get your free quote today."
        path="/"
      />
      <StructuredData />
      <Hero />
      <Stats />
      <Services />
      <About />
      <WhyChooseUs />
      <Projects />
      <Gallery />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
      <Contact />
      <MapEmbed />
    </>
  )
}
