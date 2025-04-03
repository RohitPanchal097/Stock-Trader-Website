import React from 'react'
import { motion } from 'framer-motion'
import styles from './AfterJoin.module.css'

const AfterJoin = () => {
  return (
    <>
      <section className={styles.section}>
        <motion.div
          className={styles.container}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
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
        </motion.div>
      </section>
    </>
  )
}

export default AfterJoin