import React from "react";
import styles from "./SubscriptionPlans.module.css";
import { RiVipCrownFill } from "react-icons/ri";

const SubscriptionPlans = () => {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.titleWrapper}>
          <h2 className={styles.title}>
            <span className={styles.iconWrapper}>
              <RiVipCrownFill className={styles.titleIcon} />
            </span>
            <span className={styles.titleText}>Subscription Plans</span>
          </h2>
          <p className={styles.subtitle}>
            Choose the perfect plan for your trading journey
          </p>
        </div>
        <div className={styles.plansContainer}>
          {/* 1 Month Plan */}
          <div className={styles.planCard}>
            <div className={styles.discountBadge}>50% OFF</div>
            <div className={styles.priceWrapper}>
              <span className={styles.originalPrice}>₹8000</span>
              <span className={styles.discountedPrice}>₹4000</span>
            </div>
            <h3 className={styles.duration}>FOR 1 MONTH</h3>
            <button className={styles.button}>BUY NOW</button>
          </div>

          {/* 3 Months Plan */}
          <div className={`${styles.planCard} ${styles.featured}`}>
            <div className={styles.discountBadge}>75% OFF</div>
            <div className={styles.priceWrapper}>
              <span className={styles.originalPrice}>₹24000</span>
              <span className={styles.discountedPrice}>₹6000</span>
            </div>
            <h3 className={styles.duration}>FOR 3 MONTHS</h3>
            <button className={`${styles.button} ${styles.featuredButton}`}>
              BUY NOW
            </button>
          </div>

          {/* 6 Months Plan */}
          <div className={styles.planCard}>
            <div className={styles.discountBadge}>85% OFF</div>
            <div className={styles.priceWrapper}>
              <span className={styles.originalPrice}>₹48000</span>
              <span className={styles.discountedPrice}>₹7500</span>
            </div>
            <h3 className={styles.duration}>FOR 6 MONTHS</h3>
            <button className={styles.button}>BUY NOW</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default SubscriptionPlans;
