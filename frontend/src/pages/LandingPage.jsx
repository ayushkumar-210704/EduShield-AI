import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/landing/HeroSection'
import Features from '../components/landing/Features'
import WhyChooseUs from '../components/landing/WhyChooseUs'

const LandingPage = () => {
  return (
    <div id="top">
      <Navbar />

      <main>
        <HeroSection />

        <section id="features">
          <Features />
        </section>

        <WhyChooseUs />
      </main>

      <Footer />
    </div>
  )
}

export default LandingPage