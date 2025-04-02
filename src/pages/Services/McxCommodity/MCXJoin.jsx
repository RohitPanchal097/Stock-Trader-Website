import React from "react";
import { Container } from "react-bootstrap";
import { motion } from "framer-motion";
import styles from "./MCXJoin.module.css";

const MCXJoin = () => {
  return (
    <section className={styles.joinSection}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={styles.content}
        >
          <h2 className={styles.mainTitle}>Don't Miss Out!</h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.subtitle}
          >
            ≫ Take control of your trading journey today. Join the MCX Commodity
            Premium Group and learn how to trade smarter, not harder.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={styles.buttonWrapper}
          >
            <a href="#join" className={styles.joinButton}>
              Join Our MCX Commodities Trading Channel
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className={styles.limitedSeats}
          >
            Hurry Up! Limited Seats Left
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
};

export default MCXJoin;
