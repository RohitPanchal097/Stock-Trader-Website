import React from "react";
import styles from "./HomeSection.module.css";
import { FaArrowRight } from "react-icons/fa";

const HomeSection = () => {
  return (
    <section className={styles.container}>
      <div className={styles.gridContainer}>
        <div className={styles.content}>
          <h1 className={styles.title}>MCX Commodity Premium Group</h1>
          <p className={styles.subtitle}>
            Welcome to the MCX Commodity Premium Group, your gateway to
            mastering commodity trading. Whether you are an experienced trader
            or a beginner, our SEBI-registered expert provides the guidance you
            need to make informed decisions.
          </p>

          <div className={styles.expertInfo}>
            <p>
              SEBI-registered expert:{" "}
              <span className={styles.expertName}>Gokul Chhabra</span>
            </p>
            <p>Registration Number: INH000014827</p>
          </div>

          <button className={styles.joinButton}>
            Join Our MCX Commodities Trading Channel
            <FaArrowRight />
          </button>
        </div>

        <div className={styles.imageContainer}>
          <div className={styles.decorativeElements}>
            {/* Add decorative elements like floating coins or charts */}
          </div>
          <img
            src="src\assets\MCXHeroImage.webp"
            alt="MCX Trading Illustration"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
