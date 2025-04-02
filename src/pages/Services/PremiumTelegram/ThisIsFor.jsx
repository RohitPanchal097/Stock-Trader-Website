import React from 'react'
import styles from './ThisIsFor.module.css'
import { FaBriefcase, FaChartLine, FaRegChartBar, FaBuilding, FaChartBar, FaRegNewspaper, FaSearchDollar, FaWrench, FaDollarSign } from 'react-icons/fa'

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
      <div className={styles.section}>
        <div className={styles.gradientBg}>
          <div className={`${styles.gradientCircle} ${styles.circle1}`}></div>
          <div className={`${styles.gradientCircle} ${styles.circle2}`}></div>
          <div className={styles.gridLines}></div>
        </div>
        
        <div className={styles.container}>
          <h2 className={styles.title}>Who This Membership Is For?</h2>
          
          <div className={styles.cardsGrid}>
            {membershipTypes.map((type) => (
              <div key={type.id} className={styles.card}>
                <div className={styles.icon}>{type.icon}</div>
                <div className={styles.label}>{type.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default ThisIsFor