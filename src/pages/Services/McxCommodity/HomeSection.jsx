import React from "react";
import styles from "./HomeSection.module.css";
import {
  FaArrowRight,
  FaChartLine,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import MCXHeroImage from "../../../assets/MCXHeroImage.webp";
import "bootstrap/dist/css/bootstrap.min.css";

const HomeSection = () => {
  return (
    <section className={`${styles.container} min-vh-100`}>
      <div className="container position-relative">
        <div className={`row align-items-center ${styles.mainRow}`}>
          <div className="col-lg-6">
            <div className={`${styles.content} pe-lg-4`}>
              <div className={styles.badge}>Premium Trading Group</div>
              <h1 className={`${styles.title} display-4 fw-bold mb-4`}>
                Master MCX Commodity Trading
              </h1>
              <p className={`${styles.subtitle} lead mb-5`}>
                Join our elite MCX Commodity Premium Group for expert guidance
                from{" "}
                <strong>SEBI-registered professional (INH000014827)</strong>.
                Whether you're a seasoned trader or just starting, we provide
                the tools and knowledge for successful trading.{" "}
                <strong>Expert Guidance by Gokul Chhabra</strong> ensures you
                get the best trading strategies and market insights.
              </p>

              <div className={`${styles.featuresGrid} mb-5`}>
                <div className={styles.featureItem}>
                  <FaChartLine className={styles.featureIcon} />
                  <span>Expert Analysis</span>
                </div>
                <div className={styles.featureItem}>
                  <FaShieldAlt className={styles.featureIcon} />
                  <span>Risk Management</span>
                </div>
                <div className={styles.featureItem}>
                  <FaUsers className={styles.featureIcon} />
                  <span>Community Support</span>
                </div>
              </div>

              <button
                className={`${styles.joinButton} btn btn-lg d-flex align-items-center justify-content-center`}
              >
                <span>Join Our MCX Commodities Trading Channel</span>
                <FaArrowRight className="ms-2" />
              </button>
            </div>
          </div>

          <div className="col-lg-6">
            <div className={`${styles.imageContainer} position-relative`}>
              <div className={styles.decorativeElements}>
                <div className={styles.decorativeCircle1}></div>
                <div className={styles.decorativeCircle2}></div>
                <div className={styles.decorativeLine}></div>
              </div>
              <div className={styles.imageWrapper}>
                <img
                  src={MCXHeroImage}
                  alt="MCX Trading Hero"
                  className={`${styles.image} img-fluid`}
                />
                <div className={styles.imageOverlay}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
