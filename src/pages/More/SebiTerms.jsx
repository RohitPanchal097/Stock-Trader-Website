import React from "react";
import styles from "./SebiTerms.module.css";
import { Container } from "react-bootstrap";
import { Download } from "lucide-react";

const SebiTerms = () => {
  const terms = [
    "Acceptance of the terms and conditions disclosed.",
    "Understanding that investments are subject to market risks and no guaranteed returns are provided.",
    "The fee structure and refund policy as per SEBI guidelines.",
    "Adherence to SEBI's compliance framework for research analysts."
  ];

  return (
    <div className={styles.container}>
      <Container fluid style={{ paddingLeft: "0px", paddingRight: "0px" }}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.title}>SEBI Terms and Conditions</h1>
            <div className={styles.ornament}></div>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <p>By subscribing to our research services, the client acknowledges:</p>
            <ul className={styles.list}>
              {terms.map((term, index) => (
                <li key={index} className={styles.listItem}>
                  <span className={styles.checkmark}>✓</span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
            <a 
              href="https://www.sebi.gov.in/legal/circulars/feb-2025/most-important-terms-and-conditions-mitc-for-research-analysts_91965.html" 
              className={styles.downloadButton}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className={styles.downloadIcon} size={20} />
              Download SEBI Terms & Conditions (PDF)
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SebiTerms;
