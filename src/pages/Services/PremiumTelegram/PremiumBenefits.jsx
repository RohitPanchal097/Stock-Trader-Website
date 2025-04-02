import React, { useEffect, useRef } from 'react'
import styles from './PremiumBenefits.module.css'
import { FaHandHoldingUsd, FaWhatsapp, FaDesktop, FaBullseye } from 'react-icons/fa'

const PremiumBenefits = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.animate);
            // Add a slight delay for each card to create a sequence effect
            entry.target.style.animationDelay = `${index * 0.1}s`;
          }
        });
      },
      { threshold: 0.1 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <>
    <section className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Premium Benefits</h2>
        <p className={styles.description}>
          Get access to our premium Telegram channel with exclusive features and benefits:
        </p>
        
        <div className={styles.cardsContainer}>
          <div 
            className={styles.card} 
            ref={el => cardsRef.current[0] = el}
          >
            <div className={styles.iconContainer}>
              <FaHandHoldingUsd className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Hand Holding</h3>
          </div>                                          
          
          <div 
            className={styles.card}
            ref={el => cardsRef.current[1] = el}
          >
            <div className={styles.iconContainer}>
              <FaWhatsapp className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Live Whatsapp Support</h3>
          </div>
          
          <div 
            className={styles.card}
            ref={el => cardsRef.current[2] = el}
          >
            <div className={styles.iconContainer}>
              <FaDesktop className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>5 Star Trading Setup</h3>
          </div>
          
          <div 
            className={styles.card}
            ref={el => cardsRef.current[3] = el}
          >
            <div className={styles.iconContainer}>
              <FaBullseye className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>Big Profits</h3>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default PremiumBenefits