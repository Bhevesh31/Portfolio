import React, { useEffect, useRef, useState } from 'react'
import Navbar from './components/navbar/Navbar'
import Hero from './components/hero/Hero'
import About from './components/about/About'
import Skills from './components/skills/Skills'
import Projects from './components/projects/Projects'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
import SectionDivider from './components/divider/SectionDivider'
import Reveal from './components/other/Reveal'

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

  useEffect(()=>{
    if('scrollRestoration' in history){
      history.scrollRestoration = 'manual';
    }
  },[])

  

  return (
    <div className=' w-full p-3.25 lg:p-4.5 bg-outerBg flex justify-center  transition-colors duration-300'>
    <div className='w-full lg:w-full px-3 lg:px-6 flex flex-col items-center bg-background transition-colors duration-300 border-5 lg:border-6 border-border shadow-[6px_6px_0_var(--color-border)]   lg:shadow-[8px_8px_0_var(--color-border)]'>
      
      <Navbar goToFnc = {goTo} aboutRef={aboutRef} skillsRef={skillsRef} projectRef={projectRef} contactRef={contactRef} theme={theme} setTheme={setTheme} />
      <div className='lg:w-full px-1.5 lg:px-5 transition-colors grid gap-y-10 duration-300'>
       
        <Reveal>
          <Hero />
        </Reveal>
        <SectionDivider/>
        <Reveal>
          <About ref={aboutRef}/>
        </Reveal>
        <Reveal>
          <Skills ref={skillsRef} theme={theme}/>
        </Reveal>
        <Reveal>
          <Projects ref={projectRef}/>
        </Reveal>
        <Reveal>
          <Contact ref={contactRef}/>
        </Reveal>
        <Reveal>
          <Footer />
        </Reveal>
        
        
      </div>
      
    </div>

    </div>
  )
}

export default App
