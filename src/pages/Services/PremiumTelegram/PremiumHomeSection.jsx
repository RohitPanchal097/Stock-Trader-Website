import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import styles from "./PremiumHomeSection.module.css";
import video from "../../../assets/video.mp4";

const HomeSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
        duration: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const headingText =
    "Learn To Make Consistent Profits With High Conviction Trades!!";
  // <span>Learn To Make</span>
  // <span>Consistent Profits</span>
  // <span>With High Conviction Trades!!</span>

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
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
              >
                {headingText}
              </motion.h1>

              <motion.p
                className={styles.description}
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2 },
                }}
              >
                Are you facing these problems?
              </motion.p>

              <motion.ul className={styles.list}>
                {[
                  "NOT able to Plan Entry, Exit, Targets & Stoploss",
                  "Over-trading | Day Starting with profit, but ending in loss",
                  "Blowing up the account again & again",
                  "Multiple Indicators, but not getting any success",
                  "Unable to remain profitable consistently",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    variants={listItemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={index}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{
                      x: 10,
                      transition: { duration: 0.2 },
                    }}
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                className="group relative w-fit mx-auto cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Main Button */}
                <motion.div
                  className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 p-[2px] rounded overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="relative px-6 sm:px-16 py-3 sm:py-4 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 rounded overflow-hidden">
                    {/* Shine Effect */}
                    <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-40 group-hover:animate-[shine_1s_ease-in-out]" />

                    {/* Content */}
                    <div className="relative flex flex-col items-center justify-center text-center z-10">
                      <span className="text-lg sm:text-2xl font-bold text-white tracking-wide mb-0.5 sm:mb-1 drop-shadow-lg">
                        WE ARE SEBI REGISTERED
                      </span>
                      <span className="text-base sm:text-lg text-white/90 tracking-wide drop-shadow">
                        SEBI REG. NO. : INH000014827
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-300" />
              </motion.div>

              <style jsx>{`
                @keyframes shine {
                  100% {
                    transform: translateX(100%) skew(-12deg);
                  }
                }
              `}</style>
            </motion.div>
          </Col>

          <Col lg={6} md={12}>
            <motion.div
              className={styles.videoContainer}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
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
