import GsirImage from "../../assets/gokulSir.png";
import React from "react";

const MentorIntroProto = () => {
  
  return (
    <div className="flex flex-col items-center justify-start m-8 min-h-[80%] bg-black text-white overflow-hidden">
      <h2 className="text-4xl font-bold text-center">
      Essential facts <br /> Bringing knowledge to everyone, everywhere
      </h2>
      <div className="mt-10 bg-[#0d0d0d] p-8 rounded-2xl shadow-lg flex flex-col md:flex-row items-center max-w-4xl !min-h-9xl border-1 border-gray-700 min-w-1/2 md:relative py-25 ">
        <div className="md:w-1/2 text-center md:text-left">
          <h3 className="text-4xl font-bold">Gokul Chhabra</h3>
          <p className=" text-2xl text-gray-300">Empowering Traders, Transforming Lives</p>

          <p className="text-gray-400 ">
              Gokul Chhabra, a SEBI-registered Research Analyst, Angel
              Investor, and CEO of multi-million-dollar companies, is a
              visionary in the financial world. 
                Recognized as a Social Entrepreneur by Godrej, he holds an MBA
                from MDI and a BCOM from Ramjas. With a deep passion for
                market trends and innovation, Gokul emphasizes long-term
                growth, integrity, and financial empowerment. Beyond trading,
                he fosters knowledge-sharing and philanthropy, advocating for
                financial literacy and social causes.  
            </p>
                  {/* button   */}
          <button 
            class="relative cursor-pointer py-3 px-8 text-center font-barlow inline-flex justify-center text-base uppercase text-white rounded-lg border-solid transition-transform duration-300 ease-in-out group outline-offset-4 focus:outline focus:outline-2 focus:outline-white focus:outline-offset-4 overflow-hidden"
          >
            <span class="relative z-20">Try now</span>

            <span
              class="absolute left-[-75%] top-0 h-full w-[50%] bg-white/20 rotate-12 z-10 blur-lg group-hover:left-[125%] transition-all duration-1000 ease-in-out"
            ></span>

            <span
              class="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#44a529] absolute h-[20%] rounded-tl-lg border-l-2 border-t-2 top-0 left-0"
            ></span>
            <span
              class="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#44a529] absolute group-hover:h-[90%] h-[60%] rounded-tr-lg border-r-2 border-t-2 top-0 right-0"
            ></span>
            <span
              class="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#44a529] absolute h-[60%] group-hover:h-[90%] rounded-bl-lg border-l-2 border-b-2 left-0 bottom-0"
            ></span>
            <span
              class="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#44a529] absolute h-[20%] rounded-br-lg border-r-2 border-b-2 right-0 bottom-0"
            ></span>
          </button>

        </div>
        <div className="md:w-[50%] min-h-[100%] flex justify-center mt-6 md:mt-0 md:absolute bottom-0 right-0">
        <img
              src={GsirImage}
              alt="Person using phone"
              className="min-h-[110%] object-fill rounded-lg  md:absolute -top-16"
            />
        </div>
      </div>
    </div>
  );
};

export default MentorIntroProto;
