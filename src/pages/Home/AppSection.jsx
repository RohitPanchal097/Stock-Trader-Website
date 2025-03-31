import React from "react";
import styles from "./AppSection.module.css";

const AppSection = () => {
  return (
    <>
      <section className={styles.appSection}>
        <div className={styles.container}>
          <div className={styles.content}>
            {/* Text content on the left */}
            <div className={styles.textContent}>
              <h2 className={styles.heading}>
                Your financial future is in your hands
              </h2>
              <p className={styles.description}>
                Take control of your investments with our powerful trading
                platform.
              </p>
              <div className={styles.downloadArea}>
                <div className={styles.qrCode}>
                  <img src="/qr-code.png" alt="QR Code" />
                </div>
                <div className={styles.downloadBtns}>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.rpy.dilsetkwztwx&pli=1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className={styles.downloadBtn}>
                      Get on Google Play <span className={styles.arrow}>→</span>
                      <div className={styles.btnShine}></div>
                    </button>
                  </a>
                  <a
                    href="https://apps.apple.com/us/app/dil-se-trader/id6478790800"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className={styles.downloadBtn}>
                      Download on App Store <span className={styles.arrow}>→</span>
                      <div className={styles.btnShine}></div>
                    </button>
                  </a>
                </div>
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
  );
};

export default AppSection;
