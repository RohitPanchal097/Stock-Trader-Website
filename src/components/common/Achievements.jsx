// StatsBanner.jsx
import React from "react";
import { Circle, Square, Star, Triangle } from "lucide-react";
import styles from "./Achievements.module.css";

const defaultAchievements = [
  {
    icon: Circle,
    number: "100M+",
    text: "Traders and investors use our platform.",
    highlightText: [],
  },
  {
    icon: Square,
    number: "#1",
    text: "Top website in the world when it comes to all things investing.",
    highlightText: ["Top website"],
  },
  {
    icon: Star,
    number: "1.5M+",
    text: "Mobile reviews with 4.9 average rating. No other fintech apps are more loved.",
    highlightText: [],
  },
  {
    icon: Triangle,
    number: "10M+",
    text: "Custom scripts and ideas shared by our users.",
    highlightText: ["scripts", "ideas"],
  },
];

const Achievements = ({ theme = "aboutUs" }) => {
  const getThemeClass = () => {
    switch (theme) {
      case "premium":
        return styles.premiumTheme;
      case "aboutUs":
      default:
        return "";
    }
  };

  return (
    <div className={`${styles.statsBanner} ${getThemeClass()}`}>
      {defaultAchievements.map((item, index) => (
        <div key={index} className={styles.statsItem}>
          <div className={styles.iconWrapper}>
            <item.icon className={styles.icon} />
            <h2 className={styles.statsNumber}>{item.number}</h2>
          </div>
          <p className={styles.statsText}>
            {item.text.split(" ").map((word, wordIndex) =>
              item.highlightText.includes(word) ? (
                <span
                  key={`${index}-${wordIndex}`}
                  className={styles.highlightText}
                >
                  {word}{" "}
                </span>
              ) : (
                word + " "
              )
            )}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Achievements;
