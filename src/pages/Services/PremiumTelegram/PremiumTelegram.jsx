import React from 'react'
import HomeSection from './HomeSection'
import PremiumFeatures from './PremiumFeatures'
import PremiumBenefits from './PremiumBenefits'
import SubscriptionPlans from './SubscriptionPlans'
import AfterJoin from './AfterJoin'
import NotFor from './NotFor'
import AchievementsGallery from './AchievementsGallery'
import ThisIsFor from './ThisIsFor'
import Achievements from '../../../components/common/Achievements'
import Testimonials from '../../../components/common/Testimonials'
import AboutMentor from '../../../components/common/AboutMentor'
const PremiumTelegram = () => {
  return (
    <>
      <HomeSection />
      <PremiumFeatures />
      <PremiumBenefits />
      <SubscriptionPlans />
      <AfterJoin />
      <NotFor />
      <AchievementsGallery />
      <ThisIsFor /> 
      <Achievements />
      <Testimonials />
      <AboutMentor />
      
    </>
  )
}

export default PremiumTelegram