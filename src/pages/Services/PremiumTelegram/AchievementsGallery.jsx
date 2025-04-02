import React, { useEffect, useState } from 'react'
import styles from './AchievementsGallery.module.css'
import achievement1 from '../../../assets/achievement1.jpg'
import achievement2 from '../../../assets/achievement2.jpg'
import achievement3 from '../../../assets/achievement3.jpg'
import achievement4 from '../../../assets/achievement4.jpg'
import achievement5 from '../../../assets/achievement5.jpg'
import achievement6 from '../../../assets/achievement6.jpg'
import achievement7 from '../../../assets/achievement7.jpg'
import achievement8 from '../../../assets/achievement8.jpg'
import achievement9 from '../../../assets/achievement9.jpg'
import achievement10 from '../../../assets/achievement10.jpg'
import achievement11 from '../../../assets/achievement11.jpg'
import achievement12 from '../../../assets/achievement12.jpg'
import achievement13 from '../../../assets/achievement13.jpg'
import achievement14 from '../../../assets/achievement14.jpg'
import achievement15 from '../../../assets/achievement15.jpg'


const AchievementsGallery = () => {
  const [dimensions, setDimensions] = useState({
    width: '300px',
    height: '380px',
    gap: '-20px'
  });

  useEffect(() => {
    // Function to update dimensions based on window size
    const updateDimensions = () => {
      if (window.innerWidth <= 480) {
        // Mobile phones
        setDimensions({
          width: '250px',
          height: '320px',
          gap: '-15px'
        });
      } else if (window.innerWidth <= 768) {
        // Tablets
        setDimensions({
          width: '280px',
          height: '350px',
          gap: '-18px'
        });
      } else {
        // Desktop and larger screens
        setDimensions({
          width: '300px',
          height: '380px',
          gap: '-20px'
        });
      }
    };

    // Set dimensions on initial load
    updateDimensions();

    // Update dimensions when window is resized
    window.addEventListener('resize', updateDimensions);

    // Clean up event listener on component unmount
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Array of achievement images (replace with your actual image paths)
  const achievements = [
    {
      id: 1,
      image: achievement1
    },
    {
      id: 2,
      image: achievement2
    },
    {
      id: 3,
      image: achievement3
    },
    {
      id: 4,
      image: achievement4
    },
    {
      id: 5,
      image: achievement5
    },
    {
      id: 6,
      image: achievement6
    },
    {
      id: 7,
      image: achievement7
    },
    {
      id: 8,
      image: achievement8
    },
    {
      id: 9,
      image: achievement9
    },
    {
      id: 10,
      image: achievement10
    },
    {
      id: 11,
      image: achievement11
    },
    {
      id: 12,
      image: achievement12
    },
    {
      id: 13,
      image: achievement13
    }, 
    {
      id: 14,
      image: achievement14
    },
    {
      id: 15, 
      image: achievement15
    },
  ];

  return (
    <>
      <section className={styles.section}>
        <div className={styles.headingContainer}>
          <h1 className={styles.heading}>
            Achievements
            <span className={styles.headingUnderline}></span>
          </h1>
        </div>
        
        <div 
          className={styles.slider} 
          style={{
            '--width': dimensions.width, 
            '--height': dimensions.height, 
            '--quantity': achievements.length,
            '--animation-duration': '30s',
            '--gap': dimensions.gap
          }}
        >
          <div className={styles.list}>
            {achievements.map((achievement) => (
              <div 
                key={achievement.id} 
                className={styles.item} 
                style={{
                  '--position': achievement.id,
                  animationDelay: `calc((var(--animation-duration) / ${achievements.length}) * (${achievement.id} - 1) - var(--animation-duration))`
                }}
              >
                <div className={styles.card}>
                  <img src={achievement.image} alt="Achievement" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default AchievementsGallery