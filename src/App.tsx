import Nav from './components/Nav'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Stack from './components/Stack'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Play from './components/Play'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Stack />
        <Skills />
        <Projects />
        <Play />
        <Contact />
      </main>
    </>
  )
}
