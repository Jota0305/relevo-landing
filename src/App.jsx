import Hero from './components/Hero'
import ContactForm from './components/ContactForm'
import Servicio from './components/Servicio'
import Beneficios from './components/Beneficios'
import Testimonios from './components/Testimonios'
import Cierre from './components/Cierre'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Servicio />
        <Beneficios />
        <Testimonios />
        <Cierre />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}