import React from 'react'
import styles from './AfterJoin.module.css'

const AfterJoin = () => {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.title}>AFTER JOINING THIS GROUP, YOU WILL BE ABLE TO:</h2>
          
          <div className={styles.featuresGrid}>
            <div className={styles.column}>
              <div className={styles.feature}>
                <div className={styles.checkIcon}>✓</div>
                <span>Receive detailed market insights</span>
              </div>
              <div className={styles.feature}>
                <div className={styles.checkIcon}>✓</div>
                <span>Identify institutions buy & sell zones</span>
              </div>
              <div className={styles.feature}>
                <div className={styles.checkIcon}>✓</div>
                <span>Market sentiment on price movements</span>
              </div>
            </div>
            
            <div className={styles.column}>
              <div className={styles.feature}>
                <div className={styles.checkIcon}>✓</div>
                <span>Access high-quality trading setups</span>
              </div>
              <div className={styles.feature}>
                <div className={styles.checkIcon}>✓</div>
                <span>Decide entry and exit points confidently</span>
              </div>
              <div className={styles.feature}>
                <div className={styles.checkIcon}>✓</div>
                <span>Identify exact trend reversals</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AfterJoin