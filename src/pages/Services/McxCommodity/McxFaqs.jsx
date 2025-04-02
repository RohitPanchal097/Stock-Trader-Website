import React, { useState } from "react";
import { Container } from "react-bootstrap";
import styles from "./McxFaqs.module.css";
import { motion } from "framer-motion";
import { IoIosAdd } from "react-icons/io";

const McxFaqs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What services does Dil Se Trader offer?",
      answer:
        "We provide multiple services including Intraday/BTST, Options, Futures, Commodity, and Algo Trading",
    },
    {
      question: "How can I subscribe to your services?",
      answer:
        "You can subscribe to our services through our website. Simply visit the services page and choose the plan that suits you best.",
    },
    {
      question: "Is there a free trial available?",
      answer:
        "Currently, we do not offer a free trial. However, our competitive pricing and expert-backed signals ensure that you get value for your subscription.",
    },
    {
      question: "What is the Intraday/BTST service?",
      answer:
        "Our Intraday/BTST service provides 3-4 trade signals in Market Hours. These signals are for short-term trades that are squared off the same day or the next day.",
    },
    {
      question: "What does the Options Plan include?",
      answer:
        "The Options Plan includes signals for top Nifty 50 companies & index signals.",
    },
    {
      question: "How do I know the performance of your recommendations?",
      answer:
        "We provide detailed performance reports on our website. These reports include the rationale behind each recommendation and track our performance.",
    },
    {
      question: "How can I contact Gokul Chhabra sir?",
      answer:
        "You can contact us through the following:\n• Payment & joining related: (+91) 9997771334\n• Enquiries: (+91) 9997771334\n• Email: support@dilsetrader.com",
    },
  ];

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
