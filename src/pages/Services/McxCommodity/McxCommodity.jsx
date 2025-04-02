import React from 'react'
import HomeSection from './HomeSection'
import MCXPremium from './MCXPremium'
import McxFeatures from './McxFeatures'
import McxBenefits from './McxBenefits'
import AppSection from '../../Home/AppSection'
import AboutMentor from '../../../components/common/AboutMentor'
import McxFaqs from './McxFaqs'
import MCXJoin from './MCXJoin'

const McxCommodity = () => {
  return (
    <div>
      <HomeSection />
      <MCXPremium />
      <McxFeatures />
      <McxBenefits />
      <AppSection />
      <AboutMentor />
      <MCXJoin />
      <McxFaqs />
    </div>
  )
}

export default McxCommodity;