import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import MarqueeStrip from '@/components/Marquee'
import About from '@/components/About'
import Programmes from '@/components/Programmes'
import HolidayCamps from '@/components/HolidayCamps'
import Stats from '@/components/Stats'
import Pathway from '@/components/Pathway'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <About />
      <Programmes />
      <Stats />
      <HolidayCamps />
      <Pathway />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
