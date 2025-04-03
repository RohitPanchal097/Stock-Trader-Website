import React, { useState } from "react";
import { Container } from "react-bootstrap";
import styles from "./McxFaqs.module.css";
import { motion } from "framer-motion";
import { IoIosAdd } from "react-icons/io";

const McxFaqs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={styles.sectionTitleWrapper}
        >
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <p className={styles.subHeading}>
            If you can't find an answer here, reach out to us at
            support@dilsetrader.in
          </p>
        </motion.div>

        <div className={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={styles.faqItem}
              onClick={() => toggleAccordion(index)}
            >
              <div className={styles.faqHeader}>
                <h3>{faq.question}</h3>
                <IoIosAdd
                  className={`${styles.icon} ${
                    activeIndex === index ? styles.iconActive : ""
                  }`}
                />
              </div>
              <div
                className={`${styles.faqContent} ${
                  activeIndex === index ? styles.active : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default McxFaqs;
