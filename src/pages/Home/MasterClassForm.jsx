import React from 'react';
import styles from './MasterClassForm.module.css';
import MasterClassImage from "../../assets/masterclassimage.webp";
import masterclassimage from "../../assets/masterclassimage.png";

const MasterClassForm = () => {
  return (
    <div className={styles.container}>
      <div className={styles.formSection}>
        <div className={styles.formCard}>
          <h1 className={styles.title}>MasterClass Registration</h1>
          <p className={styles.subtitle}>Join our MasterClass to learn how to trade in the stock market.</p>
          
          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <input 
                type="text" 
                placeholder='Name' 
                className={styles.input}
              />
            </div>
            
            <div className={styles.inputGroup}>
              <input 
                type="email" 
                placeholder='Email' 
                className={styles.input}
              />
            </div>
            
            <div className={styles.inputGroup}>
              <input 
                type="text" 
                placeholder='Phone Number' 
                className={styles.input}
              />
            </div>
            
            <button 
              type='submit'
              className={styles.submitButton}
            >
              Register Now
            </button>
          </form>
          
          <div className={styles.telegramSection}>
            <p className={styles.telegramText}>Join our Telegram Group</p>
            <a 
              href="https://t.me/dilsetrader7" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.telegramLink}
            >
              t.me/dilsetrader7
            </a>
          </div>
        </div>
      </div>
      
      <div className={styles.imageSection}>
        <img 
          src={masterclassimage} 
          alt="Trading Masterclass" 
          className={styles.marketingImage} 
        />
      </div>
    </div>
  );
};

export default MasterClassForm;