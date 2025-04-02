import React from 'react'
import styles from './PremiumBenefits.module.css'
import { FaChartLine, FaBell, FaUsers, FaLock } from 'react-icons/fa'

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
              <FaChartLine className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Real-Time Signals</h3>
          </div>                                          
          
          <div className={styles.card}>
            <div className={styles.iconContainer}>
              <FaBell className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Instant Notifications</h3>
          </div>
          
          <div className={styles.card}>
            <div className={styles.iconContainer}>
              <FaUsers className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Expert Community</h3>
          </div>
          
          <div className={styles.card}>
            <div className={styles.iconContainer}>
              <FaLock className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Exclusive Content</h3>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default PremiumBenefits