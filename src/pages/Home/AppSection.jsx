import React from "react";
import styles from "./AppSection.module.css";
import AppImage from "../../assets/appimage.webp";
import AppStoreImg from "../../assets/App-Store.png";
import GoogleStoreImg from "../../assets/Google-Play.png";

const AppSection = () => {
  return (
    <>
      <section className={styles.appSection}>
        <div className={styles.container}>
          <div className={styles.content}>
            {/* Text content on the left */}
            <div className={styles.textContent}>
              <h2 className={styles.heading}>
                Elevate Your Trading Anytime, Anywhere!
              </h2>
              <p className={styles.description}>
                Stay ahead with real-time trade alerts, exclusive webinars,
                courses, and expert community support—all in one app! Download
                now for seamless trading updates and learning. platform.
              </p>
              <div className={styles.downloadArea}>
                {/* <div className={styles.qrCode}>
                  <img src="/qr-code.png" alt="QR Code" />
                </div> */}
                {/* <div className={styles.downloadBtns}>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.rpy.dilsetkwztwx"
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
                </div> */}
                <div className={styles.storeContainer}>
                  <div className={styles.storeButton}>
                    <a
                      href="https://play.google.com/store/apps/details?id=com.rpy.dilsetkwztwx"
                      target="_blank"
                    >
                      <img
                        src={GoogleStoreImg}
                        alt="Get it on Google Play"
                        className="w-full h-auto"
                      />
                    </a>
                  </div>
                  <div className={styles.storeButton}>
                    <a
                      href="https://apps.apple.com/us/app/dil-se-trader/id6478790800"
                      target="_blank"
                    >
                      <img
                        src={AppStoreImg}
                        alt="Download on the App Store"
                        className="w-full h-auto"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* App image on the right */}
            <div className={styles.imageContent}>
              <img
                src={AppImage}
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
