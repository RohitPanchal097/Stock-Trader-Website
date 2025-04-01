import React from 'react';

// Import Swiper styles
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import styles from './Testimonials.module.css'; // Import CSS module

const Testimonials = () => {
  // Array of image paths for the testimonial cards
  const testimonialImages = [
    '/src/assets/Testimonial1.png',
    '/src/assets/Testimonial2.png',
    '/src/assets/Testimonial3.png',
    '/src/assets/Testimonial4.png',
    '/src/assets/Testimonial5.png',
  ];

  return (
    <div className={styles.testimonialSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Testimonials</h2>
        
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={3}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          className={styles.testimonialSwiper}
        >
          {testimonialImages.map((image, index) => (
            <SwiperSlide key={index}>
              <div className={styles.testimonialCard}>
                <img 
                  src={image} 
                  alt={`Testimonial ${index + 1}`} 
                  className={styles.testimonialImage}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonials;