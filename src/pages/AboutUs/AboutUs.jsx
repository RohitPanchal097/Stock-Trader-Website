import React, { useEffect } from 'react'
import CompanyIntro from './CompanyIntro';
import MentorIntro from './MentorInto';

const AboutUs = () => {
  useEffect(() => {
    console.log("hey");
    
  })
  return (
    <div className='w-full p-4 min-vh-100 text-light-500 bg-black'>
      <CompanyIntro />
      <MentorIntro />
    </div>
  )
}

export default AboutUs