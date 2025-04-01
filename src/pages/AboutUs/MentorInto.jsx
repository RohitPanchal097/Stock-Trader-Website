import React from 'react';
import AboutMentor from '../../components/common/AboutMentor';
import GsirImage from '../../assets/gokulSir.png';
const MentorIntro = () => {
  return (
    <div>
      
      <div className="achievement flex flex-column items-center justify-around my-4">
          <h1 className="text-5xl font-bold text-white">Essential facts</h1>
          <p className="text-xl text-gray-300">Bringing knowledge to everyone, everywhere.</p>
      </div>

      {/* container */}
      <div className=" text-white px-4 sm:px-6 lg:px-8 box-border">
       <div className="max-w-4xl  mx-auto text-center h-120 relative">
       
        <div className="mt-10 bg-gradient-to-tl from-gray-900 to-gray-500 p-0.5 rounded-4xl">
          <div className="bg-gradient-to-br from-[#0e0f12] to-gray-900 min-h-110 rounded-4xl border-1 border-gray-900 border-y-gray-500 ">
            <div className="flex flex-row md:flex-column items-center px-2">
             
              <div className='mx-2'>
                <h1 className='my-2'>Gokul Chhabra</h1>
                <h4 className="text-3xl font-extrabold sm:text-4xl">
                    Empowering Traders, Transforming Lives
                </h4>
               <div className='flex flex-column items-center gap-2'>
               <button className="bg-green-500 w-30 hover:bg-green-600 text-white font-semibold  p-3 rounded-2">
                Try now
                </button>
               <a href="#" className="mt-4 text-sm text-black-400 hover:text-gray-300 no-underline decoration-gray-100">
                Learn more &gt;
               </a>
               </div>
              </div>

             <div className='IndividualImage absolute h-[100%] z-2 -top-10 right-0'>
             <img
                src={GsirImage}
                alt="Person using phone"
                className=" object-cover  h-[100%]"
              />
             </div>
              
            </div>
          </div>
        </div>
      </div>
    </div>
      </div>
   
  )
}

export default MentorIntro;