import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import styles from "./HomeSection.module.css";
import video from "../../../assets/video.mp4";

const HomeSection = () => {
  // Variants for animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3,
        duration: 0.5 
      } 
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };
  
  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const headingText = "Learn To Make Consistent Profits With High Conviction Trades!!";

  return (
    <section className={styles.container}>
      <Container fluid>
        <Row className="align-items-center">
          <Col lg={6} md={12} className={styles.contentWrapper}>
            <motion.div 
              className={styles.content}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={containerVariants}
            >
              <motion.h1 
                className={styles.glitchText}
                variants={itemVariants}
                data-text={headingText}
              >
                {headingText}
              </motion.h1>
              
              <motion.p 
                className={styles.description}
                variants={itemVariants}
              >
                Are you facing these problems?
              </motion.p>
              
              <motion.ul className={styles.list}>
                {[
                  "NOT able to Plan Entry, Exit, Targets & Stoploss",
                  "Over-trading | Day Starting with profit, but ending in loss",
                  "Blowing up the account again & again",
                  "Multiple Indicators, but not getting any success",
                  "Unable to remain profitable consistently"
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    variants={listItemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={index}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
              
              <motion.button 
                className={styles.talkButton}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
              >
                WE ARE SEBI REGISTERED <br />
                SEBI REG. NO. : INH000014827  
              </motion.button>
            </motion.div>
          </Col>
          
          <Col lg={6} md={12}>
            <motion.div 
              className={styles.videoContainer}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <video className={styles.video} autoPlay loop muted playsInline>
                <source src={video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HomeSection;
