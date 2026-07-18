import { ThemeProvider } from './context/ThemeContext'
import { FloatingActions } from './components/layout/FloatingActions'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { About } from './components/sections/About'
import { Appointment } from './components/sections/Appointment'
import { CaseResults } from './components/sections/CaseResults'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { FAQ } from './components/sections/FAQ'
import { Hero } from './components/sections/Hero'
import { PracticeAreas } from './components/sections/PracticeAreas'
import { Testimonials } from './components/sections/Testimonials'
import { WhyChooseUs } from './components/sections/WhyChooseUs'

export default function App() {
  return (
    <ThemeProvider>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <PracticeAreas />
        <Experience />
        <WhyChooseUs />
        <CaseResults />
        <Testimonials />
        <FAQ />
        <Appointment />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </ThemeProvider>
  )
}
