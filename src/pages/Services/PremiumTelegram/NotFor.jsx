import React from 'react'
import styles from './NotFor.module.css'
import { motion } from 'framer-motion'

const NotFor = () => {
  return (
    <>
      <motion.section
        className={styles.section}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className={styles.container}>
          <h2 className={styles.heading}>WHO IS THIS NOT FOR?</h2>
          <div className={styles.cardContainer}>
            {['Who doesn\'t believe in himself.',
              'Who doesn\'t want to be a Millionaire?',
              'Who doesn\'t want High Conviction Trades?',
              'Who doesn\'t want to make a future in Trading?'].map((text, index) => (
              <motion.div
                className={styles.card}
                key={index}
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.3 }}
              >
                <p className={styles.cardText}>{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </>
  )
}

export default NotFor