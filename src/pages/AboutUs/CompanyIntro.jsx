import React from 'react';
import TeamImage from "../..//assets/team.png";
// import 

const CompanyIntro = () => {
  return (
    <div className='text-light mx-auto bg-sky-500 '>

        <img src={TeamImage} alt="Dilse trader Team" height={1000} width={1200} className='m-auto'/>
        <div className=" flex flex-column items-center justify-around mt-4 ">
          <h1 className='w-[75%] mx-auto md:w-[50%]'>We're on a mission to help every retail and institutional <span className='text-[#6aff41]'>traders</span> unlock their potential at highest </h1>
          <h3 className='w-[75%] mx-auto md:w-[50%] opacity-[75%] mb-4'>with data-driven, transparent, and SEBI-compliant stock market research</h3>
          <p className='w-[75%] mx-auto md:w-[50%] font-bold opacity-[50%] '>As a SEBI-registered Research Analyst <span className='text-[#6aff41]'>(INH000014827)</span>, we provide independent and professional market insights, ensuring that our clients receive reliable, unbiased, and well-researched investment recommendations.</p>
        </div>
        <div className="achievement flex flex-column items-center justify-around mt-4 ">
          <h1 className="text-5xl font-bold text-white">Essential facts</h1>
          <p className="text-xl text-gray-300">Bringing knowledge to everyone, everywhere.</p>
        </div>

    </div>
  )
}

export default CompanyIntro