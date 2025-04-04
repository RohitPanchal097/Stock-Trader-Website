import React from "react";
import PremiumHomeSection from "./PremiumHomeSection";
import PremiumFeatures from "./PremiumFeatures";
import PremiumBenefits from "./PremiumBenefits";
import SubscriptionPlans from "./SubscriptionPlans";
import AfterJoin from "./AfterJoin";
import NotFor from "./NotFor";
import AchievementsGallery from "./AchievementsGallery";
import ThisIsFor from "./ThisIsFor";
import Achievements from "../../../components/common/Achievements";
import Testimonials from "../../../components/common/Testimonials";
import AboutMentor from "../../../components/common/AboutMentor";
import styles from "./PremiumTelegram.module.css";


const PremiumTelegram = () => {
  return (
    <div className={styles.container}>
      <PremiumHomeSection />
      <PremiumFeatures />
      <PremiumBenefits />
      <SubscriptionPlans />
      <AfterJoin />
      <NotFor />
      <AchievementsGallery />
      <ThisIsFor />
      <Achievements theme="premium" />
      <Testimonials theme="premium" />
      <AboutMentor theme="premium" />
    </div>
  );
};

export default PremiumTelegram;
