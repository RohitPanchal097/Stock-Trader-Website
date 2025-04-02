import React from 'react'
import styles from './NotFor.module.css'

const NotFor = () => {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.heading}>WHO IS THIS NOT FOR?</h2>
          <div className={styles.cardContainer}>
            <div className={styles.card}>
              <p className={styles.cardText}>
                Who doesn't believe in himself.
              </p>
            </div>
            
            <div className={styles.card}>
              <p className={styles.cardText}>
                Who doesn't want to be a Millionaire?
              </p>
            </div>
            
            <div className={styles.card}>
              <p className={styles.cardText}>
                Who doesn't want High Conviction Trades?
              </p>
            </div>
            
            <div className={styles.card}>
              <p className={styles.cardText}>
                Who doesn't want to make a future in Trading?
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default NotFor