import React from "react";
import { motion } from "framer-motion";
import styles from "./RefundPolicy.module.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.5
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

const listItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3
    }
  }
};

const RefundPolicy = () => {
  return (
    <motion.div
      className={styles.refundContainer}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div className={styles.header} variants={itemVariants}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Refund and Cancellation Policy
        </motion.h1>
        <motion.p 
          className={styles.subtitle}
          variants={itemVariants}
        >
          We prioritize transparency and compliance with RBI-mandated guidelines
          regarding refunds and cancellations. Please review our policy before
          making a purchase.
        </motion.p>
      </motion.div>

      <motion.div 
        className={styles.refundBox}
        variants={itemVariants}
      >
        <motion.h2 
          className={styles.sectionTitle}
          variants={itemVariants}
        >
          Refund Policy
        </motion.h2>

        <motion.ul 
          className={styles.list}
          variants={containerVariants}
        >
          {[
            "Refund requests must be made within <span className={styles.highlight}>7 days</span> of purchase.",
            "Applicable only for first-time purchases of a course/webinar/service.",
            "Minimum <span className={styles.highlight}>50% completion</span> of the course/webinar/service is required.",
            "No refunds for downloadable resources, tools, or bonus materials.",
            "Discounted, bundled, or promotional purchases are non-refundable."
          ].map((text, index) => (
            <motion.li
              key={index}
              className={styles.listItem}
              variants={listItemVariants}
              whileHover={{ x: 10, transition: { duration: 0.2 } }}
              dangerouslySetInnerHTML={{ __html: text }}
            />
          ))}
        </motion.ul>

        <motion.div 
          className={styles.section}
          variants={itemVariants}
        >
          <motion.h3 
            className={styles.sectionTitle}
            variants={itemVariants}
          >
            Refund Request Process
          </motion.h3>
          <motion.ol 
            className={styles.list}
            variants={containerVariants}
          >
            {[
              'Email <span className={styles.highlight}>support@dilsetrader.in</span> with the subject line "Refund Request – [Course/Service Name]".',
              "Provide order details (Transaction ID, email, mobile number, receipt).",
              "Clearly state the reason for the refund request."
            ].map((text, index) => (
              <motion.li
                key={index}
                className={styles.listItem}
                variants={listItemVariants}
                whileHover={{ x: 10, transition: { duration: 0.2 } }}
                dangerouslySetInnerHTML={{ __html: text }}
              />
            ))}
          </motion.ol>
        </motion.div>

        <motion.div 
          className={styles.section}
          variants={itemVariants}
        >
          <motion.h3 
            className={styles.sectionTitle}
            variants={itemVariants}
          >
            Non-Refundable Circumstances
          </motion.h3>
          <motion.ul 
            className={styles.list}
            variants={containerVariants}
          >
            {[
              'Refund requests made after <span className={styles.highlight}>7 days</span> of the transaction.',
              'Failure to complete at least <span className={styles.highlight}>50%</span> of the course/webinar/service.',
              'Requests citing financial problems or time constraints.'
            ].map((text, index) => (
              <motion.li
                key={index}
                className={styles.listItem}
                variants={listItemVariants}
                whileHover={{ x: 10, transition: { duration: 0.2 } }}
                dangerouslySetInnerHTML={{ __html: text }}
              />
            ))}
          </motion.ul>
        </motion.div>

        <motion.div 
          className={styles.section}
          variants={itemVariants}
        >
          <motion.h2 
            className={styles.sectionTitle}
            variants={itemVariants}
          >
            Cancellation Policy
          </motion.h2>
          <motion.p 
            className={styles.sectionContent}
            variants={itemVariants}
          >
            Once a course/webinar/service is purchased, it{" "}
            <span className={styles.highlight}>cannot be canceled</span>, unless
            eligible for a refund.
          </motion.p>
        </motion.div>

        <motion.div 
          className={styles.section}
          variants={itemVariants}
        >
          <motion.h3 
            className={styles.sectionTitle}
            variants={itemVariants}
          >
            Subscription or Recurring Payments
          </motion.h3>
          <motion.ul 
            className={styles.list}
            variants={containerVariants}
          >
            {[
              'Subscriptions can be canceled anytime before the next billing cycle.',
              'Email <span className={styles.highlight}>support@dilsetrader.in</span> with "Subscription Cancellation Request" at least <span className={styles.highlight}>48 hours before renewal</span>.',
              'No refunds for partial usage of a subscription.'
            ].map((text, index) => (
              <motion.li
                key={index}
                className={styles.listItem}
                variants={listItemVariants}
                whileHover={{ x: 10, transition: { duration: 0.2 } }}
                dangerouslySetInnerHTML={{ __html: text }}
              />
            ))}
          </motion.ul>
        </motion.div>

        <motion.div 
          className={styles.section}
          variants={itemVariants}
        >
          <motion.h3 
            className={styles.sectionTitle}
            variants={itemVariants}
          >
            Compliance Statement
          </motion.h3>
          <motion.p 
            className={styles.sectionContent}
            variants={itemVariants}
          >
            We adhere to{" "}
            <span className={styles.highlight}>
              Reserve Bank of India (RBI) regulations
            </span>{" "}
            regarding digital payments and refunds. All refund and cancellation
            requests undergo proper verification to ensure compliance.
          </motion.p>
        </motion.div>

        <motion.div 
          className={styles.contactSection}
          variants={itemVariants}
        >
          <motion.p 
            className={styles.contactText}
            variants={itemVariants}
          >
            For further assistance, contact:
          </motion.p>
          <motion.a
            href="mailto:support@dilsetrader.in"
            className={styles.contactEmail}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            support@dilsetrader.in
          </motion.a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default RefundPolicy;
