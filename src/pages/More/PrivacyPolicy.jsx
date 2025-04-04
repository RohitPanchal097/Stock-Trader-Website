import React from "react";
import styles from "./PrivacyPolicy.module.css";

const PrivacyPolicy = () => {
  return (
    <div className={styles.privacyContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Gokul Chhabra</h1>
        <p className={styles.subtitle}>
          SEBI Registered Research Analyst{" "}
          <span className={styles.registrationNumber}>INH000014827</span>
        </p>
      </div>

      <div className={styles.privacyBox}>
        <h2 className={styles.privacyTitle}>Privacy Policy</h2>
        <div className={styles.ornament}></div>
        
        <div className={styles.section}>
          <p className={styles.sectionContent}>
            Dear User,
          </p>
          <p className={styles.sectionContent}>
            At <span className={styles.highlight}>Dil Se Trader</span>, we prioritize the protection of your privacy and are dedicated to ensuring a transparent and secure experience for all users. Our privacy policy provides insights into how we handle and utilize the information we collect from you.
          </p>
        </div>
        
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Information We Collect</h3>
          <p className={styles.sectionContent}>
            We gather essential personal details such as your name, email, phone number, and address. Additionally, we collect information about your interaction with our website through the use of cookies to enhance services and personalize your experience.
          </p>
        </div>
        
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Data Protection & Sharing</h3>
          <p className={styles.sectionContent}>
            We do not sell or disclose your personal information to third parties. We only share information with trusted service providers to optimize internal processes and marketing efforts, including the use of Google Analytics for insights.
          </p>
        </div>
        
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Your Rights & Security</h3>
          <p className={styles.sectionContent}>
            You have the option to opt out of marketing communications. We take necessary precautions to protect your data and ensure compliance with legal regulations.
          </p>
        </div>
        
        <div className={styles.contactSection}>
          <h3 className={styles.sectionTitle}>Contact Us</h3>
          <div className={styles.ornament}></div>
          <p className={styles.contactText}>
            For any inquiries regarding privacy, contact our CEO & Co-Founder,{" "}
            <span className={styles.highlight}>Gokul Chhabra</span>, via email at{" "}
            <a href="mailto:support@dilsetrader.in" className={styles.contactEmail}>
              support@dilsetrader.in
            </a>{" "}
            or call <span className={styles.highlight}>+919997771334</span>.
          </p>
          
          <p className={styles.sectionContent}>
            Sincerely,
            <br />
            <span className={styles.highlight}>Dil Se Trader Team</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
