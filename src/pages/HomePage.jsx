import Ticker from '../sections/Ticker'
import Navbar from '../sections/Navbar'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Services from '../sections/Services'
import WhyUs from '../sections/WhyUs'
import Testimonials from '../sections/Testimonials'
import Contact from '../sections/Contact'
import Footer from '../sections/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'
import useReveal from '../components/useReveal'

export default function HomePage() {
  useReveal()

  return (
    <>
      <Ticker />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
