import React, { useState, useEffect } from "react";
import styles from "./Pricing.module.css";
// Import your images from assets
import basicImage from "/src/assets/IntradayLakhpati.webp"; // Add these images to your assets
import standardImage from "/src/assets/MasterBundle.png";
import premiumImage from "/src/assets/PremiumChannel.webp";
import proImage from "/src/assets/MCXPremium.webp";
import eliteImage from "/src/assets/AlgoTrading.webp";

const ServiceCard = ({ image, title, description, isRecommended, link }) => {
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
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.learnMoreBtn}
      >
        <span className={styles.btnText}>Learn More</span>
        <span className={styles.btnShine}></span>
      </a>
    </div>
  );
};

const Pricing = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const services = [
    {
      image: basicImage,
      title: "INTRADAY LAKHPATI WEBINAR",
      description: "5-STAR Trading Setup + Indicator",
      isRecommended: false,
      link: "https://workshop.dilsetrader.in/",
    },
    {
      image: standardImage,
      title: "2025 TRADING MASTER BUNDLE",
      description: "(With Buy/Sell Indicator)",
      isRecommended: false,
      link: "https://dilsetrader.com/course/pOCZZswVGf",
    },
    {
      image: proImage,
      title: "PREMIUM TELEGRAM CHANNEL",
      description: "DIL SE TRADER SEBI Registered",
      isRecommended: true,
      link: "https://wa.me/your-number?text=Interested%20in%20Premium%20Telegram%20Channel",
    },
    {
      image: premiumImage,
      title: "MCX COMMODITY PREMIUM GROUP",
      description: "DIL SE TRADER SEBI Registered",
      isRecommended: false,
      link: "https://wa.me/your-number?text=Interested%20in%20MCX%20Commodity%20Premium%20Group",
    },
    {
      image: eliteImage,
      title: "ALGO TRADING VIP GROUP",
      description: "DIL SE TRADER SEBI Registered",
      isRecommended: false,
      link: "https://dilsetrader.com/g/DqZnCfOZ35",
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
