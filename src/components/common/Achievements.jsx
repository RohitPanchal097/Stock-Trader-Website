// StatsBanner.jsx
import React from 'react';
import { Circle, Square, Star, Triangle } from 'lucide-react';
import styles from './Achievements.module.css';

const Achievements = () => {
  return (
    <div className={styles.statsBanner}>
      <div className={styles.statsItem}>
        <div className={styles.iconWrapper}>
          <Circle className={styles.icon} />
          <h2 className={styles.statsNumber}>100M+</h2>
        </div>
        <p className={styles.statsText}>
          Traders and investors use our platform.
        </p>
      </div>

      <div className={styles.statsItem}>
        <div className={styles.iconWrapper}>
          <Square className={styles.iconsq} />
          <h2 className={styles.statsNumber}>
            <span>#1</span>
          </h2>
        </div>
        <p className={styles.statsText}>
          <span className={styles.blueText}>Top website</span> in the world when it comes to all things investing.
        </p>
      </div>

      <div className={styles.statsItem}>
        <div className={styles.iconWrapper}>
          <Star className={styles.icon} />
          <h2 className={styles.statsNumber}>1.5M+</h2>
        </div>
        <p className={styles.statsText}>
          Mobile reviews with 4.9 average rating. No other fintech apps are more loved.
        </p>
      </div>

      <div className={styles.statsItem}>
        <div className={styles.iconWrapper}>
          <Triangle className={styles.icon} />
          <h2 className={styles.statsNumber}>10M+</h2>
        </div>
        <p className={styles.statsText}>
          Custom <span className={styles.blueText}>scripts</span> and <span className={styles.blueText}>ideas</span> shared by our users.
        </p>
      </div>
    </div>
  );
};

export default Achievements;