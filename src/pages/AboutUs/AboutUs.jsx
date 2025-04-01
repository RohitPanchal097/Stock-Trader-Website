import React, { useEffect } from 'react'
import CompanyIntro from './CompanyIntro';


const AboutUs = () => {
  useEffect(() => {
    console.log("hey");
    
  })
  return (
    <div className='w-full p-4 min-vh-100 text-light-500 bg-pink-500'>
      <CompanyIntro />
      
    </div>
  )
}

export default AboutUs