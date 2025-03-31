import React from "react";
import HeroSection from "./HeroSection";
import AboutMentor from "../../components/common/AboutMentor";
// import Courses from "./Courses";
import Pricing from "../More/Pricing";
import Testimonials from "../../components/common/Testimonials";
import TickerTape from "./TickerTape";
import AppSection from "./AppSection";

const Home = () => {
  return (
    <div className="w-full mb-20">
      <HeroSection />
      <TickerTape />
      <AboutMentor />
      <Pricing />
      <Testimonials />
      <AppSection />
    </div>
  );
};

export default Home;
