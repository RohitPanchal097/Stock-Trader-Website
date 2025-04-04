import React from "react";
import { motion } from "framer-motion";
import styles from "./Disclaimer.module.css";

const Disclaimer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className={styles.disclaimerContainer}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Header Section */}
      <motion.div 
        className={styles.header}
        variants={itemVariants}
      >
        <motion.h1 
          className={styles.title}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Gokul Chhabra
        </motion.h1>
        <motion.p 
          className={styles.subtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          SEBI Registered Research Analyst{" "}
          <span className={styles.registrationNumber}>INH000014827</span>
        </motion.p>
      </motion.div>

      {/* Disclaimer Box */}
      <motion.div 
        className={styles.disclaimerBox}
        variants={itemVariants}
      >
        <motion.h1 
          className={styles.disclaimerTitle}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Disclaimer
        </motion.h1>
        <motion.p 
          className={styles.disclaimerSubtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Please read the following carefully before proceeding.
        </motion.p>
        <motion.div 
          className={styles.ornament}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        ></motion.div>

        {/* Disclaimer Content */}
        <motion.ol 
          className={styles.disclaimerList}
          variants={containerVariants}
        >
          {[
            "Investments in the securities market are subject to market risks. Read all related documents carefully before investing.",
            "Registration granted by SEBI and certification from NISM do not guarantee performance or assure returns to investors.",
            "The fee is paid for research recommendations and is non-refundable.",
            "We do not provide guaranteed profits, fixed returns, or operate on a profit-sharing model.",
            "Images used are for illustrative purposes only.",
            "We are not responsible for any financial losses incurred.",
            "Please consult an investment advisor before trading. Trade only as per your risk profile.",
            "Trading in options is highly volatile. By using our services, you acknowledge the associated risks.",
            "Testimonials shared by clients are personal opinions and do not guarantee future performance.",
            "All recommendations are confidential and for paid members only. Unauthorized distribution is legally actionable.",
            "Recommendations should not be the sole basis for investment decisions. Always seek professional advice before trading.",
            "For queries, email support@dilsetrader.in with your registered phone number.",
            "Reports based on technical and derivative analysis study price charts and market movements rather than company fundamentals.",
            "The research analyst, entity, or associates do not hold financial interests in the subject company.",
            "The research analyst or associates do not own 1% or more securities of the subject company.",
            "The research analyst or associates do not have any material conflict of interest at the time of publication.",
            "No compensation has been received from the subject company in the past 12 months.",
            "The research analyst or associates have not co-managed a public offering for the subject company in the past 12 months.",
            "No compensation has been received for investment banking, brokerage, or merchant banking services.",
            "No compensation has been received for non-banking services in the past 12 months.",
            "No benefits have been received from third parties related to this research report.",
            "The research analyst has not been engaged in market-making activities for the subject company.",
            "The research analyst has never served as an officer, director, or employee of the subject company.",
            "The research analyst does not have any material conflict of interest at the time of publishing this research."
          ].map((text, index) => (
            <motion.li 
              key={index} 
              className={styles.disclaimerItem}
              variants={itemVariants}
              whileHover={{ scale: 1.02, x: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {text.includes("support@dilsetrader.in") ? (
                <div className={styles.emailWrapper}>
                  <span>For queries, email</span>
                  <a href="mailto:support@dilsetrader.in" className={styles.contactEmail}>
                    support@dilsetrader.in
                  </a>
                  <span>with your registered phone number.</span>
                </div>
              ) : (
                text
              )}
            </motion.li>
          ))}
        </motion.ol>

        {/* Contact Section */}
        <motion.div 
          className={styles.contactSection}
          variants={itemVariants}
        >
          <motion.p 
            className={styles.contactText}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            For any queries, contact us at:
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <a href="mailto:support@dilsetrader.in" className={styles.contactEmail}>
              support@dilsetrader.in
            </a>
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Disclaimer;
