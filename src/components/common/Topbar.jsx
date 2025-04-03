import React from "react";
import { Container, Navbar } from "react-bootstrap";
import { FaPhone, FaEnvelope } from "react-icons/fa";
import styles from "./Topbar.module.css";
import sebiLogoImage from "../../assets/Sebi-logo.svg";
const Topbar = () => {
  return (
    <div className={styles.topbarWrapper}>
      <Container fluid className={styles.topbar}>
        <div className={styles.contactInfo}>
          <a href="tel:9997771334" className={styles.contactLink}>
            <FaPhone className={styles.icon} />
            <span>9997771334</span>
          </a>
          <a
            href="mailto:support@dilsetrader.in"
            className={styles.contactLink}
          >
            <FaEnvelope className={styles.icon} />
            <span>support@dilsetrader.in</span>
          </a>
        </div>
        <div className={styles.sebiInfo}>
          <img
            src={sebiLogoImage}
            alt="SEBI Logo"
            className={styles.sebiLogo}
          />
          <span>SEBI Registered Number :- INH000014827</span>
        </div>
      </Container>
    </div>
  );
};

export default Topbar;
