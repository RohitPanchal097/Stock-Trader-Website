import React from 'react';
import TeamImage from "../..//assets/team.png";
// import 

const CompanyIntro = () => {
  return (
    <>
<div className='mx-auto mt-2 text-light'>
     <img src={TeamImage} alt="Dilse trader Team" height={800} width={1200} className='m-auto bg-pink-400'/>
     <div className='flex flex-col items-center '>
      <h1 className='w-[75%] sm:w-[60%] md:w-[60%] text-center m-2'>We're on a mission to help every retail and institutional <span className='text-[#6aff41]'>traders</span> unlock their potential at highest</h1>
      <h3 className='w-[75%] sm:w-[60%] md:w-[55%] text-center mb-4 opacity-[60%]'>with data-driven, transparent, and SEBI-compliant stock market research</h3>
      <p className='w-[75%] sm:w-[60%] md:w-[55%] font-bold opacity-[60%] text-center'>As a SEBI-registered Research Analyst <span className='text-[#6aff41]'>(INH000014827)</span>, we provide independent and professional market insights, ensuring that our clients receive
       reliable, unbiased, and well-researched investment recommendations.</p>
     </div>
</div>
    </>
  )
}

export default CompanyIntro;
