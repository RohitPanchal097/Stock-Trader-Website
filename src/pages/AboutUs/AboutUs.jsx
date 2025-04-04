import React, { useEffect } from 'react'
import CompanyIntro from './CompanyIntro';
import MentorIntro from './MentorInto';
import MissionAndVision from './MissionAndVision';
import Achievements from '../../components/common/Achievements';
import PhilosophyCard from './philosophyCards';

const AboutUs = () => {
  useEffect(() => {
    console.log("hey");
    
  })
  return (
    <div className='w-full p-4 min-vh-100 text-light-500 bg-black'>
      <CompanyIntro />
      <MentorIntro />
      <MissionAndVision />
      <Achievements />
      <PhilosophyCard />
    </div>
  )
}

export default AboutUs