import Hero from './components/Hero.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-charcoal overflow-x-hidden">
      <main className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-5 sm:pt-8 lg:pt-10 pb-8 space-y-5 lg:space-y-6">
        <Hero />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
