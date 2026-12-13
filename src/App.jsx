import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-charcoal overflow-x-hidden">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 pt-5 pb-6 space-y-4">
        <Hero />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
