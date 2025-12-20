import React from 'react'
import ProjectCard from './ProjectCard'
import img1 from "./images/github.png"
import ecomImg from "./images/ecom.png"
import pfImg from "./images/portfolio.png"
import weatherPng from "./images/weather.png"
import tttImg from "./images/tic-tac-toe.png"
import todoImage from "./images/todo.png"



const Projects = ({ref}) => {

  const projecDescription = {
    portfolioDes: "Personal portfolio website built with React, featuring responsive design, smooth animations using framer motion, and light/dark theme toggle.",
    ecomDes: "Glimmer is a React-based e-commerce application featuring authentication, dynamic product listing, and state managed cart functionality.",
    gitDes:"Search and explore GitHub user profiles and public repositories using a responsive React application  powered by GitHub API.",    
    weatherDes:"Simple weather application built with HTML, CSS, JavaScript, and OpenWeather API with map powered by Leaflet.",
    ticDes: "Classic Tic Tac Toe game developed with JavaScript, featuring turn-based logic, interactive and resposive UI design.",
    todoDes: "Simple to-do app implementing CRUD funtionality, localStorage data saving, and light dark theme toggle for better usability."
  }

  return (
    <div ref={ref} className='w-full mt-14 pb-3 md:pt-4'>
      <div className='text-[26px] text-text lg:text-[32px] font-semibold w-fit px-3.25 py-1.5 lg:px-4 lg:py-2 border-3 border-border shadow-[6px_6px_0_var(--color-border)] bg-title'>
        <h1>PROJECTS</h1>
        </div>
      <div className='grid grid-cols-[1fr] md:grid-cols-[1fr_1fr] lg:grid-cols-[1fr_1fr_1fr] gap-x-12 gap-y-10 md:gap-x-10 md:gap-y-10 lg:gap-x-12 lg:gap-y-14 mt-10 lg:mt-15 px-0 lg:px-4'>
        <ProjectCard title={"Personal Portfolio"} description = {projecDescription.portfolioDes} image={pfImg} liveUrl={"https://bheveshsahu.vercel.app/"} gitUrl={"https://github.com/Bhevesh31/Bhevesh-Portfolio"} tech={["ri-reactjs-fill","ri-javascript-fill","ri-tailwind-css-fill","ri-remixicon-fill"]} />
        <ProjectCard title={"Glimmer E-commerce"} description = {projecDescription.ecomDes} image={ecomImg} liveUrl={"https://glimmer-e-commerce.vercel.app/"} gitUrl={"https://github.com/Bhevesh31/Glimmer-e-commerce"} tech={["ri-reactjs-fill","ri-javascript-fill","ri-tailwind-css-fill","ri-firebase-fill"]} />
        <ProjectCard title={"Github Profile Finder"} description = {projecDescription.gitDes} image={img1} liveUrl={"https://github-profile-finder-nu-gilt.vercel.app/"} gitUrl={"https://github.com/Bhevesh31/Github-profile-finder"} tech={["ri-reactjs-fill","ri-javascript-fill","ri-tailwind-css-fill","ri-github-fill"]} />
        <ProjectCard title={"Weather app"} description = {projecDescription.weatherDes} image={weatherPng} liveUrl={"https://bhevesh31.github.io/Weather-app/"} gitUrl={"https://github.com/Bhevesh31/Weather-app"} tech={["ri-javascript-fill", "ri-css3-fill","ri-html5-fill", "ri-sun-foggy-fill"]} />
        <ProjectCard title={"Tic-Tac-Toe"} description = {projecDescription.ticDes} image={tttImg} liveUrl={"https://bhevesh31.github.io/Tic-Tac-Toe/"} gitUrl={"https://github.com/Bhevesh31/Tic-Tac-Toe"} tech={["ri-javascript-fill","ri-css3-fill","ri-html5-fill"]} />
        <ProjectCard title={"TO-DO app"} description = {projecDescription.todoDes} image={todoImage} liveUrl={" https://bhevesh31.github.io/To-Do-App/"} gitUrl={"https://github.com/Bhevesh31/To-Do-App"} tech={["ri-javascript-fill","ri-css3-fill","ri-html5-fill"]} />
      </div>
      
    </div>
  )
}

export default Projects
