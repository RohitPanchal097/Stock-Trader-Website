import React from "react";
import styles from "./HomeSection.module.css";
import video from "../../../assets/video.mp4";

const HomeSection = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.glitchText}>
          Learn To Make Consistent Profits With High Conviction Trades!!
        </h1>
        <p className={styles.description}>Are you facing these problems?</p>
        <ul className={styles.list}>
          <li>NOT able to Plan Entry, Exit, Targets & Stoploss</li>
          <li>Over-trading | Day Starting with profit, but ending in loss</li>
          <li>Blowing up the account again & again</li>
          <li>Multiple Indicators, but not getting any success</li>
          <li>Unable to remain profitable consistently</li>
        </ul>
        <button className={styles.talkButton}>
          WE ARE SEBI REGISTERED <br />
          SEBI REG. NO. : INH000014827  
        </button>
      </div>

      <div className={styles.videoContainer}>
        <video className={styles.video} autoPlay loop muted playsInline>
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
};

export default HomeSection;
