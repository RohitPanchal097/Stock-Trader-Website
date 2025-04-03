import React from "react";
import ContactForms from "./ContactForms";
import { ContactFaqsData } from "./ContactFaqsData";
import Faqs from "../../components/common/Faqs";
import styles from "./ContactForms.module.css";


const ContactUs = () => {
  return (
    <div className={styles.pageWrapper}>
      <div className={styles.animatedBg}></div>
      <ContactForms />
      <Faqs faqs={ContactFaqsData} />
    </div>
  );
};

export default ContactUs;
