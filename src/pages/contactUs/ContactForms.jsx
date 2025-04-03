import React, { useState } from "react";
import styles from "./ContactForms.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPlayCircle,
} from "react-icons/fa";
import {
  FaXTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa6";

const ContactForms = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log(formData);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Animated Background */}
      <div className={styles.animatedBg}></div>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.glowCircle}></div>
        <h1 className={styles.mainTitle}>
          Want to get in touch?
          <span className={styles.accent}>Contact Us</span>
        </h1>
        <p className={styles.subtitle}>
          Got questions? We'd love to hear from you.
        </p>
      </section>

      <div className="container">
        <div className="row g-4">
          {/* Contact Cards Section */}
          <div className="col-lg-6">
            <div className={styles.contactCards}>
              {/* Email Card */}
              <div className={`${styles.contactCard} ${styles.emailCard}`}>
                <div className={styles.cardIcon}>
                  <FaEnvelope />
                </div>
                <div className={styles.cardContent}>
                  <h3>Email Us</h3>
                  <p>support@dilsetrader.in</p>
                  <a
                    href="mailto:support@dilsetrader.in"
                    className={styles.cardLink}
                  >
                    Send Email →
                  </a>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className={`${styles.contactCard} ${styles.whatsappCard}`}>
                <div className={styles.cardIcon}>
                  <FaWhatsapp />
                </div>
                <div className={styles.cardContent}>
                  <h3>WhatsApp</h3>
                  <p>+91 9997771334</p>
                  <a
                    href="https://wa.me/919997771334"
                    className={styles.cardLink}
                  >
                    Chat Now →
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className={`${styles.contactCard} ${styles.phoneCard}`}>
                <div className={styles.cardIcon}>
                  <FaPhone />
                </div>
                <div className={styles.cardContent}>
                  <h3>Call Us</h3>
                  <p>+91 9997771334</p>
                  <a href="tel:+919997771334" className={styles.cardLink}>
                    Call Now →
                  </a>
                </div>
              </div>

              {/* Address Card */}
              <div className={`${styles.contactCard} ${styles.addressCard}`}>
                <div className={styles.cardIcon}>
                  <FaMapMarkerAlt />
                </div>
                <div className={styles.cardContent}>
                  <h3>Visit Us</h3>
                  <p>
                    24, Kamal Colony, Delhi Road,
                    <br />
                    Sahranpur, UP 247001
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardLink}
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className={styles.socialSection}>
              <h3>Connect With Us</h3>
              <div className={styles.socialLinks}>
                <a href="#" className={styles.socialLink} aria-label="YouTube">
                  <FaYoutube />
                </a>
                <a href="#" className={styles.socialLink} aria-label="Twitter">
                  <FaXTwitter />
                </a>
                <a
                  href="#"
                  className={styles.socialLink}
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
                <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
                <a href="#" className={styles.socialLink} aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="col-lg-6">
            <div className={styles.formWrapper}>
              <div className={styles.formHeader}>
                <h2>Send Us a Message</h2>
                <p>We'll get back to you as soon as possible</p>
              </div>

              <form onSubmit={handleSubmit} className={styles.contactForm}>
                <div className={styles.formGroup}>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className={styles.formInput}
                  />
                  <label htmlFor="name" className={styles.formLabel}>
                    Your Name
                  </label>
                </div>

                <div className={styles.formGroup}>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Your Email"
                    className={styles.formInput}
                  />
                  <label htmlFor="email" className={styles.formLabel}>
                    Your Email
                  </label>
                </div>

                <div className={styles.formGroup}>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Your Message (0/250 characters)"
                    className={styles.formTextarea}
                    rows="5"
                  />
                  <label htmlFor="message" className={styles.formLabel}>
                    Your Message
                  </label>
                </div>

                <button type="submit" className={styles.submitButton}>
                  <span>Send Message</span>
                  <div className={styles.buttonIcon}>→</div>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForms;
