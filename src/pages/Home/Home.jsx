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

export default Home;
