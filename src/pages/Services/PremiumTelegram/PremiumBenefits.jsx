import React from 'react'
import styles from './PremiumBenefits.module.css'
import { FaHandHoldingUsd, FaWhatsapp, FaDesktop, FaBullseye } from 'react-icons/fa'

const PremiumBenefits = () => {
  return (
    <>
    <section className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Premium Benefits</h2>
        <p className={styles.description}>
          Get access to our premium Telegram channel with exclusive features and benefits:
        </p>
        
        <div className={styles.cardsContainer}>
          <div className={styles.card}>
            <div className={styles.iconContainer}>
              <FaHandHoldingUsd className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Hand Holding</h3>
          </div>                                          
          
          <div className={styles.card}>
            <div className={styles.iconContainer}>
              <FaWhatsapp className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Live Whatsapp Support</h3>
          </div>
          
          <div className={styles.card}>
            <div className={styles.iconContainer}>
              <FaDesktop className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>5 Star Trading Setup</h3>
          </div>
          
          <div className={styles.card}>
            <div className={styles.iconContainer}>
              <FaBullseye className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Big Profits</h3>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default PremiumBenefits