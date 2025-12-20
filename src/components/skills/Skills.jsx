import React from 'react'
import 'remixicon/fonts/remixicon.css'
import skillData from "./skillData.json"
import SkillCard from './SkillCard'

const Skills = ({ref, theme}) => {
  return (
    <div ref={ref} className='w-full mt-14 md:pt-4'>
      <div className='text-[26px] lg:text-[32px] font-semibold w-fit px-3.25 py-1.5 lg:px-4 lg:py-2  border-3 border-border shadow-[6px_6px_0_var(--color-border)] bg-title'>
        <h1 className='text-text'>SKILLS</h1>
      </div>
      <div className='grid grid-cols-[1fr] md:grid-cols-[1fr_1fr]  lg:grid-cols-[1fr_1fr_1fr] gap-9 mt-12 p-4 '>

      <SkillCard tagData={skillData[0]} colorName={theme==="dark"?"#1d8dab" : "#61DBFB"} titleName={"FRONTEND"} titleLogo={"ri-reactjs-fill"} fw={400}/>
      <SkillCard tagData={skillData[1]} colorName={theme==="dark"?"#d51af0" : "#e85bfc"} titleName={"LANGUAGES"} titleLogo={"ri-code-view"} fw={700}/>
      <SkillCard tagData={skillData[2]} colorName={theme==="dark"?"#6ca611" : "#9ef01a"} titleName={"TOOLS & MORE"} titleLogo={"ri-tools-fill"} fw={700}/>

        
      </div>
    </div>
  )
}

export default Skills
