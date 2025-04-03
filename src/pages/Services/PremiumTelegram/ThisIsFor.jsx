import React from 'react'
import styles from './ThisIsFor.module.css'
import { FaBriefcase, FaChartLine, FaRegChartBar, FaBuilding, FaChartBar, FaRegNewspaper, FaSearchDollar, FaWrench, FaDollarSign } from 'react-icons/fa'
import { motion } from 'framer-motion';

const ThisIsFor = () => {
  const membershipTypes = [
    { id: 1, icon: <FaBriefcase />, label: "Job Professionals" },
    { id: 2, icon: <FaRegChartBar />, label: "Beginners" },
    { id: 3, icon: <FaChartLine />, label: "Investors" },
    { id: 4, icon: <FaBuilding />, label: "Business Man" },
    { id: 5, icon: <FaChartBar />, label: "Stock Broker" },
    { id: 6, icon: <FaRegNewspaper />, label: "Beginner Stock Trader" },
    { id: 7, icon: <FaSearchDollar />, label: "Financial Advisor" },
    { id: 8, icon: <FaDollarSign />, label: "Investment Advisor" },
    { id: 9, icon: <FaRegChartBar />, label: "Research Analyst" },
    { id: 10, icon: <FaChartLine />, label: "Hedge Fund Manager" },
    { id: 11, icon: <FaWrench />, label: "Operation Manager" },
    { id: 12, icon: <FaDollarSign />, label: "Investors" },
  ];

  return (
    <>
      <motion.div 
        className={styles.section}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className={styles.gradientBg}>
          <motion.div 
            className={`${styles.gradientCircle} ${styles.circle1}`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          ></motion.div>
          <motion.div 
            className={`${styles.gradientCircle} ${styles.circle2}`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          ></motion.div>
          <div className={styles.gridLines}></div>
        </div>
        
        <div className={styles.container}>
          <h2 className={styles.title}>Who This Membership Is For?</h2>
          
          <motion.div 
            className={styles.cardsGrid}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {
                opacity: 0,
                y: 20
              },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {membershipTypes.map((type) => (
              <motion.div 
                key={type.id} 
                className={styles.card}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className={styles.icon}>{type.icon}</div>
                <div className={styles.label}>{type.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </>
  )
}

export default ThisIsFor