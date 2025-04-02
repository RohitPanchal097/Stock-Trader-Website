import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import styles from "./McxBenefits.module.css";
import GokulChhabra from "../../../assets/Gokul-Chhabra-Pic_9-1024x683.webp";

const McxBenefits = () => {
  const benefits = [
    {
      id: 1,
      text: "Access to exclusive Telegram Premium Group.",
    },
    {
      id: 2,
      text: "Increase your profitability with expert advice.",
    },
    {
      id: 3,
      text: "Stay ahead with regular updates on market trends.",
    },
    {
      id: 4,
      text: "Gain confidence in your trading decisions with our actionable guidance.",
    },
  ];

  return (
    <section className={styles.benefitsSection}>
      <Container className={styles.mainContainer}>
        <Row className="justify-content-center mb-5">
          <Col lg={10} className="text-center">
            <div className={styles.sectionTitleWrapper}>
              <motion.h2
                className={styles.sectionTitle}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Benefits of Joining
              </motion.h2>
            </div>
          </Col>
        </Row>

        <Row className="align-items-center">
          <Col lg={6}>
            <motion.div
              className={styles.imageContainer}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={GokulChhabra}
                alt="Gokul Chhabra"
                className={styles.teamImage}
              />
            </motion.div>
          </Col>

          <Col lg={6}>
            <div className={styles.benefitsList}>
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.id}
                  className={styles.benefitItem}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <div className={styles.checkmark}>✓</div>
                  <p>{benefit.text}</p>
                </motion.div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default McxBenefits;
