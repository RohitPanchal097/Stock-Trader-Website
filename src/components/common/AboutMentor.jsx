import React from "react";
import styles from "./AboutMentor.module.css";
import GokulSir from "../../assets/gokulSir.png";

const AboutMentor = ({ theme = "default" }) => {
  const getThemeClass = () => {
    switch (theme) {
      case "premium":
        return styles.premiumTheme;
      case "mcx":
        return styles.mcxTheme;
      default:
        return "";
    }
  };

  return (
    <div className={`${styles.mentorShowcase} ${getThemeClass()}`}>
      <div className={styles.mentorContent}>
        <div className={styles.mentorImageContainer}>
          <img src={GokulSir} alt="Gokul Sir" className={styles.mentorImage} />
          <div className={`${styles.mentorGlow} ${getThemeClass()}`}></div>
        </div>

        <div className={`${styles.mentorText} ${getThemeClass()}`}>
          <h2>Gokul Chhabra – Visionary Leader in Trading & Investing</h2>
          {/* <h3>Over these years, Gokul has empowered 5,00,000+ Traders to maximize their profits and secure a prosperous livelihood with his most successful "Zero To Hero Program" & his Super Advanced Price Action Concepts.</h3> */}
          <p>
            Gokul Chhabra, a SEBI-Registered Research Analyst, Angel Investor,
            and CEO of multi-million-dollar companies, is a recognized Social
            Entrepreneur by Godrej. With an MBA from MDI and a B.Com from
            Ramjas, he is a top-rated Financial Analyst at just 27. Having
            mentored over a million students, he empowers traders through his
            acclaimed "Zero to Hero Program" and advanced price action
            strategies. Join him on the journey to financial success!
          </p>

          {/* <div className={styles.heroCta}>
            <button className={styles.primaryBtn}>
              <span className={styles.btnText}>Learn more</span>
              <span className={styles.btnShine}></span>
            </button>
            <button className={styles.secondaryBtn}>Read testimonials</button>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default AboutMentor;
