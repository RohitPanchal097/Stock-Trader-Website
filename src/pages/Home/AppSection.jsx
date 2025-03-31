import React from 'react'
import styles from './AppSection.module.css'

const AppSection = () => {
  return (
    <>
      <section className={styles.appSection}>
        <div className={styles.container}>
          <div className={styles.content}>
            {/* Text content on the left */}
            <div className={styles.textContent}>
              <h2 className={styles.heading}>Your financial future is in your hands</h2>
              <p className={styles.description}>Take control of your investments with our powerful trading platform.</p>
              <div className={styles.downloadArea}>
                <div className={styles.qrCode}>
                  <img src="/qr-code.png" alt="QR Code" />
                </div>
                <button className={styles.downloadBtn}>
                  Download app now <span className={styles.arrow}>→</span>
                  <div className={styles.btnShine}></div>
                </button>
              </div>
            </div>
            
            {/* App image on the right */}
            <div className={styles.imageContent}>
              <img 
                src="/app-screenshot.png" 
                alt="Trading App" 
                className={styles.appImage}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AppSection