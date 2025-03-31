import React, { useState, useEffect } from "react";
import styles from "./Pricing.module.css";
// Import your images from assets
import basicImage from "/src/assets/IntradayLakhpati.webp"; // Add these images to your assets
import standardImage from "/src/assets/MasterBundle.png";
import premiumImage from "/src/assets/PremiumChannel.webp";
import proImage from "/src/assets/MCXPremium.webp";
import eliteImage from "/src/assets/AlgoTrading.webp";

const ServiceCard = ({ image, title, description, isRecommended }) => {
  return (
    <div
      className={`${styles.card} ${isRecommended ? styles.recommended : ""}`}
    >
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.serviceImage} />
        <div className={styles.imageGlow}></div>
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {isRecommended && (
        <div className={styles.recommendedBadge}>Recommended</div>
      )}
      <button className={styles.learnMoreBtn}>
        <span className={styles.btnText}>Learn More</span>
        <span className={styles.btnShine}></span>
      </button>
    </div>
  );
};

const Pricing = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const services = [
    {
      image: basicImage,
      title: "Starter Pack",
      description: "Perfect for beginners starting their trading journey",
      isRecommended: false,
    },
    {
      image: standardImage,
      title: "Basic Trading",
      description: "For traders learning the fundamentals",
      isRecommended: false,
    },
    {
      image: proImage,
      title: "Pro Trading",
      description: "Advanced strategies for serious traders",
      isRecommended: true,
    },
    {
      image: premiumImage,
      title: "Premium Trading",
      description: "Professional level trading with advanced features",
      isRecommended: false,
    },
    {
      image: eliteImage,
      title: "Elite Trading",
      description: "Ultimate trading experience with exclusive features",
      isRecommended: false,
    },
  ];

  // Function to handle scroll
  const handleScroll = (e) => {
    const container = e.target;
    const scrollPosition = container.scrollLeft;
    const cardWidth = container.offsetWidth;
    const newIndex = Math.round(scrollPosition / cardWidth);
    setActiveIndex(newIndex);
  };

  return (
    <div className={styles.container}>
      <div className={styles.cardsContainer} onScroll={handleScroll}>
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>

      {/* Pagination Dots */}
      <div className={styles.paginationDots}>
        {services.map((_, index) => (
          <span
            key={index}
            className={`${styles.dot} ${
              index === activeIndex ? styles.activeDot : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Pricing;
