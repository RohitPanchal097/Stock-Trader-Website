import React from "react";
import GsirImage from "../../assets/gokulSir.png";
import styles from "../Home/HeroSection.module.css"; // Import CSS module

export default function MentorIntroProto() {
  return (
    <>
      <div className="achievement flex flex-col items-center justify-around my-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-white text-center">
          Essential facts
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 text-center">
          Bringing knowledge to everyone, everywhere.
        </p>
      </div>

      {/* Container */}
      <div className="text-white px-4 sm:px-6 lg:px-8 box-border ">
        <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center md:items-start lg:relative gap-6 border border-y-gray-500 rounded-4xl lg:relative">
          
          {/* Text container */}
          <div className="flex flex-col items-start text-left w-full md:w-1/2 p-4">
            <h1 className="my-2 text-2xl sm:text-3xl font-bold">Gokul Chhabra</h1>
            <h4 className="text-2xl sm:text-3xl font-extrabold">
              Empowering Traders, Transforming Lives
            </h4>
            <p className="w-full md:w-[80%] lg:w-[60%] text-gray-300">
              Gokul Chhabra, a SEBI-registered Research Analyst, Angel
              Investor, and CEO of multi-million-dollar companies, is a
              visionary in the financial world.
              <span className="hiddenSpan d-none">
                Recognized as a Social Entrepreneur by Godrej, he holds an MBA
                from MDI and a BCOM from Ramjas. With a deep passion for
                market trends and innovation, Gokul emphasizes long-term
                growth, integrity, and financial empowerment. Beyond trading,
                he fosters knowledge-sharing and philanthropy, advocating for
                financial literacy and social causes.
              </span>
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 mt-4 w-full md:w-auto">
              <div className={styles["hero-cta"]}>
                <a
                  href="https://dilsetrader.com/webinar/F3tp1hdirg"
                  className={`${styles["primary-btn"]} shadow-none`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className={styles["btn-text"]}>Try Now</span>
                  <span className={styles["btn-shine"]}></span>
                </a>
              </div>

              {/* Learn More Link */}
              <div className="text-gray-300">
                <a
                  href="#"
                  className="text-sm no-underline group transition-all duration-300 ease-in-out hover:text-[#6aff41]"
                  style={{ color: "#D1D5DB" }}
                >
                  <span className="text-gray-300 hover:text-[#6aff41]">
                    Learn more
                  </span>
                  <span className="inline-block ml-1 group-hover:translate-x-1 hover:text-[#6aff41] transition-transform duration-300 ease-in-out">
                    &gt;
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Image container */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end  -top-10 right-0 lg:absolute">
            <img
              src={GsirImage}
              alt="Person using phone"
              className="object-contain max-w-xs sm:max-w-sm md:max-w-md"
            />
          </div>

        </div>
      </div>
    </>
  );
}