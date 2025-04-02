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
            <ul className={styles.features}>
              <li>5 users</li>
              <li>Basic AI analytics</li>
              <li>10 GB of storage</li>
              <li>Access to all core features</li>
            </ul>
            <button className={styles.button}>Get started</button>
          </div>

          {/* Growth Plan */}
          <div className={`${styles.planCard} ${styles.featured}`}>
            <h3>Growth plan</h3>
            <div className={styles.price}>$29/month</div>
            <ul className={styles.features}>
              <li>25 users</li>
              <li>Advanced AI analytics</li>
              <li>10 GB of storage</li>
              <li>Enhanced security</li>
            </ul>
            <button className={`${styles.button} ${styles.featuredButton}`}>Get started</button>
          </div>

          {/* Enterprise Plan */}
          <div className={styles.planCard}>
            <h3>Enterprise plan</h3>
            <div className={styles.price}>Contact sales</div>
            <ul className={styles.features}>
              <li>Unlimited users</li>
              <li>Full AI analytics</li>
              <li>Advanced security</li>
              <li>24/7 priority support</li>
            </ul>
            <button className={styles.button}>Contact us</button>
          </div>
        </div>
      </section>
    </>
  )
}

export default SubscriptionPlans