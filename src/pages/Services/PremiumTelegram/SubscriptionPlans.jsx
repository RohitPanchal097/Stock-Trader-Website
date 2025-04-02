import React from 'react'
import styles from './SubscriptionPlans.module.css'

const SubscriptionPlans = () => {
  return (
    <>
      <section className={styles.section}>
        <h2 className={styles.title}>Simple, Transparent Pricing</h2>
        <div className={styles.plansContainer}>
          {/* Starter Plan */}
          <div className={styles.planCard}>
            <h3>Starter plan</h3>
            <div className={styles.price}>$29/month</div>
            {/* <ul className={styles.featuresList}>
              <li><span className={styles.checkIcon}>✓</span> 5 users</li>
              <li><span className={styles.checkIcon}>✓</span> Basic AI analytics</li>
              <li><span className={styles.checkIcon}>✓</span> 10 GB of storage</li>
              <li><span className={styles.checkIcon}>✓</span> Access to all core features</li>
            </ul> */}
            <button className={styles.button}>Get started</button>
          </div>

          {/* Growth Plan */}
          <div className={`${styles.planCard} ${styles.featured}`}>
            <h3>Growth plan</h3>
            <div className={styles.price}>$29/month</div>
            {/* <ul className={styles.featuresList}>
              <li><span className={styles.checkIcon}>✓</span> 25 users</li>
              <li><span className={styles.checkIcon}>✓</span> Advanced AI analytics</li>
              <li><span className={styles.checkIcon}>✓</span> 10 GB of storage</li>
              <li><span className={styles.checkIcon}>✓</span> Enhanced security</li>
            </ul> */}
            <button className={`${styles.button} ${styles.featuredButton}`}>Get started</button>
          </div>

          {/* Enterprise Plan */}
          <div className={styles.planCard}>
            <h3>Enterprise plan</h3>
            <div className={styles.price}>Contact sales</div>
            {/* <ul className={styles.featuresList}>
              <li><span className={styles.checkIcon}>✓</span> Unlimited users</li>
              <li><span className={styles.checkIcon}>✓</span> Full AI analytics</li>
              <li><span className={styles.checkIcon}>✓</span> Advanced security</li>
              <li><span className={styles.checkIcon}>✓</span> 24/7 priority support</li>
            </ul> */}
            <button className={styles.button}>Contact us</button>
          </div>
        </div>
      </section>
    </>
  )
}

export default SubscriptionPlans