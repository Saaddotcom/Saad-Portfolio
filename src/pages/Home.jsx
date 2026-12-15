import Hero from '../components/Hero'
import SelectedWork from '../components/SelectedWork'
import LabSection from '../components/LabSection'
import About from '../components/About'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <div className="page">
      <Hero />
      <About />
      <SelectedWork />
      <Experience />
      <Skills />
      <Contact />
      <LabSection />
    </div>
  )
}
