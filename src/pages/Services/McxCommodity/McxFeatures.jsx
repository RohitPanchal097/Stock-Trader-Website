import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./McxFeatures.module.css";
import { motion } from "framer-motion";

// Import icons from react-icons
import { BiLineChart } from "react-icons/bi";
import { BsGraphUp } from "react-icons/bs";
import { MdGroups } from "react-icons/md";
import { IoBookSharp } from "react-icons/io5";

const McxFeatures = () => {
  const features = [
    {
      icon: <BiLineChart />,
      title: "Daily Market Analysis",
      description:
        "Stay updated with detailed insights into commodity price movements.",
    },
    {
      icon: <BsGraphUp />,
      title: "Exclusive Trading Calls",
      description:
        "Get high-quality trading signals that cater to both short-term and long-term investors.",
    },
    {
      icon: <MdGroups />,
      title: "Interactive Sessions",
      description:
        "Participate in Q&A sessions and live discussions to clarify doubts and enhance your trading knowledge.",
    },
    {
      icon: <IoBookSharp />,
      title: "Learning Resources",
      description:
        "Access valuable resources, including tutorials, case studies, and more, to strengthen your understanding of commodity trading.",
    },
  ];

  return (
    <section className={styles.featuresSection}>
      <Container>
        <div className={styles.sectionTitleWrapper}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.sectionTitle}
          >
            Why Choose Our Premium Group?
          </motion.h2>
        </div>
        <Row className="g-4">
          {features.map((feature, index) => (
            <Col key={index} lg={3} md={6} sm={12}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={styles.featureCard}
              >
                <div className={styles.iconWrapper}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            </Col>
          ))}
        </Row>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className={styles.ctaWrapper}
        >
          <a href="#join" className={styles.ctaButton}>
            Join Our MCX Commodities Trading Channel
          </a>
        </motion.div>
      </Container>
    </section>
  );
};

export default McxFeatures;
