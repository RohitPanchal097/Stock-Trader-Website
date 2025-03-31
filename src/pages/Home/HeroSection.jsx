import React from "react";
import personImage from "../../assets/gokulSir.png"; // Make sure to add your image to assets
import styles from "./HeroSection.module.css"; // Import CSS module

const HeroSection = () => {
  return (
    <div className={styles["hero-section"]}>
      {/* Background Elements */}
      <div className={styles["hero-bg"]}>
        <div className={styles["grid-lines"]}></div>
        <div className={styles["particles"]}></div>
        <div
          className={`${styles["gradient-circle"]} ${styles["circle-1"]}`}
        ></div>
        <div
          className={`${styles["gradient-circle"]} ${styles["circle-2"]}`}
        ></div>
        <div
          className={`${styles["gradient-circle"]} ${styles["circle-3"]}`}
        ></div>
      </div>

      {/* Background Image */}
      <div className={styles["background-image"]}>
        <img src={personImage} alt="Trader" />
        <div className={styles["image-overlay"]}></div>
      </div>

      <div className={styles["container"]}>
        <div className={styles["hero-content"]}>
          {/* Text Content */}
          <div className={styles["hero-text"]}>
            <h1 className={styles["glitch-text"]}>
              <span className={styles["glitch-text-line"]}>Let's Dream</span>
              <span className={styles["glitch-text-line"]}> Big with</span>
              <span className={styles["glitch-text-line"]}> Gokul Chhabra</span>
            </h1>

            <p className={styles["hero-subtitle"]}>
              Gokul Chhabra aims to revolutionize stock research with
              tech-assisted analysis for retail investors, building India’s
              largest research ecosystem.
              <br />
              "We are registered with SEBI as Research Analyst under SEBI
              (Research Analysts) Regulations, 2014."
            </p>

            <div className={styles["hero-cta"]}>
              <a
                href="https://dilsetrader.com/webinar/F3tp1hdirg"
<<<<<<< Updated upstream
                className={styles["primary-btn"]}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles["btn-text"]}>Start now for $0</span>
                <span className={styles["btn-shine"]}></span>
              </a>

              <a href="#learn-more" className={styles["secondary-btn"]}>
                Learn more
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 1L15 8L8 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M1 8H15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
=======
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className={styles["primary-btn"]}>
                  <span className={styles["btn-text"]}>Start Your Journey</span>
                  <span className={styles["btn-shine"]}></span>
                </button>
>>>>>>> Stashed changes
              </a>
            </div>

            {/* Stats Section */}
            <div className={styles["hero-stats"]}>
              <div className={styles["stat-item"]}>
                <span className={styles["stat-number"]}>5,000+</span>
                <span className={styles["stat-label"]}>Trading Individuals Coached</span>
              </div>
              <div className={styles["stat-item"]}>
                <span className={styles["stat-number"]}>12,000+</span>
                <span className={styles["stat-label"]}>Master Class Conducted</span>
              </div>
              <div className={styles["stat-item"]}>
                <span className={styles["stat-number"]}>77.7K+</span>
                <span className={styles["stat-label"]}>YouTube Subscribers</span>
              </div>
              <div className={styles["stat-item"]}>
                <span className={styles["stat-number"]}>1M+</span>
                <span className={styles["stat-label"]}>Instagram Followers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles["scroll-indicator"]}>
        <div className={styles["mouse"]}>
          <div className={styles["wheel"]}></div>
        </div>
        <p>Scroll down</p>
      </div>
    </div>
  );
};

export default HeroSection;
