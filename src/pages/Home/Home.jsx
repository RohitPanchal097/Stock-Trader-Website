<<<<<<< Updated upstream
import React from "react";
import HeroSection from "./HeroSection";
import AboutMentor from "../../components/common/AboutMentor";
// import Courses from "./Courses";
import Pricing from "../More/Pricing";

const Home = () => {
  return (
    <div className="w-full mb-20">
      <HeroSection />
      <AboutMentor />
      <Pricing />
    </div>
  );
};
=======
import React from 'react'
import HeroSection from './HeroSection'
import Achievements from '../../components/common/Achievements'

const Home = () => {
  return (
    <div>
      <HeroSection />
      {/* <Achievements /> */}
    </div>
  )
}
>>>>>>> Stashed changes

export default Home;
