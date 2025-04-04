import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import styles from "./Testimonials.module.css";

const defaultTestimonials = [
  {
    name: "Rahul Sharma",
    role: "Professional Trader",
    image: "/src/assets/Testimonial1.png",
    content:
      "The insights and strategies I've learned have completely transformed my trading approach. The results speak for themselves!",
    rating: 5,
  },
  {
    name: "Priya Patel",
    role: "Options Trader",
    image: "/src/assets/Testimonial2.png",
    content:
      "Clear, actionable advice that has helped me consistently improve my trading performance. Highly recommended!",
    rating: 5,
  },
  {
    name: "Amit Kumar",
    role: "Day Trader",
    image: "/src/assets/Testimonial3.png",
    content:
      "The premium group has been a game-changer for me. The community and support are invaluable.",
    rating: 5,
  },
  {
    name: "Sneha Gupta",
    role: "Equity Investor",
    image: "/src/assets/Testimonial4.png",
    content:
      "Expert guidance and timely alerts have helped me make better trading decisions. Worth every penny!",
    rating: 5,
  },
  {
    name: "Rajesh Verma",
    role: "Futures Trader",
    image: "/src/assets/Testimonial5.png",
    content:
      "The technical analysis and market insights are top-notch. My trading has become much more profitable.",
    rating: 5,
  },
];

const Testimonials = ({
  theme = "default",
  testimonials = defaultTestimonials,
}) => {
  const getThemeClass = () => {
    switch (theme) {
      case "premium":
        return styles.premiumTheme;
      case "aboutUs":
        return styles.aboutUsTheme;
      default:
        return "";
    }
  };

  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <div className={`${styles.testimonialSection} ${getThemeClass()}`}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>What Our Traders Say</h2>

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
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className={styles.testimonialCard}>
                <div className={styles.testimonialContent}>
                  <div className={styles.testimonialHeader}>
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className={styles.testimonialImage}
                    />
                    <div className={styles.testimonialInfo}>
                      <h3 className={styles.testimonialName}>
                        {testimonial.name}
                      </h3>
                      <p className={styles.testimonialRole}>
                        {testimonial.role}
                      </p>
                      <div className={styles.testimonialRating}>
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                  </div>
                  <p className={styles.testimonialText}>
                    {testimonial.content}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonials;
