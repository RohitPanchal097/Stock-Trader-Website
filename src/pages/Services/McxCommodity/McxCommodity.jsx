import React from 'react'
import HomeSection from './HomeSection'
import MCXPremium from './MCXPremium'
import McxFeatures from './McxFeatures'
import McxBenefits from './McxBenefits'
import AppSection from '../../home/AppSection'
import AboutMentor from '../../../components/common/AboutMentor'
import MCXJoin from './MCXJoin'
import { McxFaqsData } from './McxFaqsData'
import Faqs from '../../../components/common/Faqs'


const McxCommodity = () => {
  return (
    <div>
      <HomeSection />
      <MCXPremium />
      <McxFeatures />
      <McxBenefits />
      <AppSection />
      <AboutMentor theme="mcx" />
      <MCXJoin />
      <Faqs faqs={McxFaqsData} />
    </div>
  )
}

export default McxCommodity;