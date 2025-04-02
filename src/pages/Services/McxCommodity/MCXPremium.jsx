import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import styles from "./MCXPremium.module.css";

const MCXPremium = () => {
  const features = [
    {
      title: "Trusted World",
      description:
        "Learn from Gokul Chhabra, a SEBI-registered analyst with a proven track record in the market.",
      icon: "🌐",
    },
 
    {
      title: "Real-Time Updates",
      description:
        "Receive timely insights and updates directly through our Telegram channel.",
      icon: "⚡",
    },
  ];

  const rightFeatures = [
    {
      title: "Comprehensive Coverage",
      description:
        "Receive timely insights and updates directly through our Telegram channel.",
      icon: "👑",
    },
    {
      title: "Risk Management Guidance",
      description:
        "Learn strategies to manage risks effectively and maximize returns.",
      icon: "💪",
    },
   
  ];

  return (
    <div className={styles.mcxPremium}>
      <motion.div
        className={styles.headingContainer}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={styles.mainHeading}>Why Choose Our Premium Group?</h1>
      </motion.div>

      <Container fluid className={styles.mainContainer}>
        <Row className="align-items-center">
          {/* Left Features */}
          <Col lg={3} md={12} className={styles.sideFeatures}>
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className={styles.featureCard}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className={styles.featureIcon}>{feature.icon}</div>
                <div className={styles.featureContent}>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </Col>

          {/* Center Mobile App Display */}
          <Col lg={6} md={12} className={styles.centerContent}>
            <motion.div
              className={styles.phoneDisplay}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.statsOverlay}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>15+</span>
                  <span className={styles.statLabel}>Years Experience</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>200k+</span>
                  <span className={styles.statLabel}>Active Users</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>50+</span>
                  <span className={styles.statLabel}>Expert Analysts</span>
                </div>
              </div>
            </motion.div>
          </Col>

          {/* Right Features */}
          <Col lg={3} md={12} className={styles.sideFeatures}>
            {rightFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className={styles.featureCard}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className={styles.featureIcon}>{feature.icon}</div>
                <div className={styles.featureContent}>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default MCXPremium;
