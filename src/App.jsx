import React, { useRef, useState } from 'react'
import Navbar from './components/navbar/Navbar'
import Hero from './components/hero/Hero'
import About from './components/about/About'
import Skills from './components/skills/Skills'
import Projects from './components/projects/Projects'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
import SectionDivider from './components/divider/SectionDivider'

const App = () => {

  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "light")

  const aboutRef = useRef();
  const skillsRef = useRef();
  const projectRef = useRef();
  const contactRef = useRef();

  const goTo=(elemRef)=>{
    elemRef.current.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  console.log(window.innerWidth);
  

  return (
    <div className=' w-full p-4.5 bg-outerBg flex justify-center  transition-colors duration-300'>
    <div className=' flex flex-col items-center bg-background transition-colors duration-300 border-6 border-border px-6  shadow-[8px_8px_0_var(--color-border)]'>
      
      <Navbar goToFnc = {goTo} aboutRef={aboutRef} skillsRef={skillsRef} projectRef={projectRef} contactRef={contactRef} theme={theme} setTheme={setTheme} />
      <div className='px-5 transition-colors grid gap-y-10 duration-300'>
        <Hero />
        <SectionDivider/>
        <About ref={aboutRef}/>
        <Skills ref={skillsRef} theme={theme}/>
        <Projects ref={projectRef}/>
        <Contact ref={contactRef}/>
        <Footer />
      </div>
      
    </div>

    </div>
  )
}

export default App
