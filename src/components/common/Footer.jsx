import {
  FaTelegramPlane,
  FaYoutube,
  FaTwitter,
  FaInstagram,
  FaGooglePlay,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { NavLink } from "react-router";

import AppStoreImg from "../../assets/App-Store.png";
import GoogleStoreImg from "../../assets/Google-Play.png";
import styles from "./Footer.module.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-black text-white py-8 px-4 cursor-default w-full ">
      <div className="max-w-7xl mx-auto mt-5">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-14 ">
          {/* Social Media Section */}
          <div className="flex flex-col gap-2 flex-wrap md:col-span-1">
            <h3
              className={`text-base font-bold mb-3 text-left ${styles.socialMediaHeading}`}
            >
              Follow us on social media
            </h3>
            <div className="flex gap-3 cursor-pointer flex-wrap">
              <a
                href="https://www.youtube.com/@dilsetrader"
                target="blank"
                className="p-2 border rounded-md  shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300 text-white active:text-white focus:text-white visited:text-white"
              >
                <FaYoutube size={20} />
              </a>
              <a
                href="https://t.me/dilsetrader7"
                className="p-2 border rounded-md p-2 border rounded-md shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300 text-white active:text-white focus:text-white visited:text-white"
              >
                <FaTelegramPlane size={20} />
              </a>
              <a
                href="https://x.com/ChhabraGokul"
                className="p-2 border rounded-md shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300 text-white active:text-white focus:text-white visited:text-white"
              >
                <FaTwitter size={20} />
              </a>
              <a
                href="https://www.instagram.com/dilsetrader.official/#"
                className="p-2 border rounded-md  shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300 text-white active:text-white focus:text-white visited:text-white"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.rpy.dilsetkwztwx"
                className="p-2 border rounded-md shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300 text-white active:text-white focus:text-white visited:text-white"
              >
                <FaGooglePlay size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/gokulchhabra/"
                className="p-2 border rounded-md p-2 border rounded-md shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300 text-white active:text-white focus:text-white visited:text-white"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://api.whatsapp.com/send/?phone=919997771334&text&type=phone_number&app_absent=0 vv"
                className="p-2 border rounded-md p-2 border rounded-md shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300 text-white active:text-white focus:text-white visited:text-white"
              >
                <FaWhatsapp size={20} />
              </a>
            </div>

            {/* Contact Us Container */}
            <div className="contactUs p-6 rounded-lg text-white w-full my-4 flex flex-col gap-2">
              <h3 className="text-lg font-bold mb-4">Contact Us</h3>
              <div className="">
                <div className="flex items-center space-x-2 gap-3 cursor-pointer ">
                  <FaEnvelope size={20} />
                  <a
                    href="mailto:support@dilsetrader.in"
                    className=" text-white no-underline  "
                  >
                    support@dilsetrader.in
                  </a>
                </div>
                {/* here  */}
                <div className="flex flex-col items-start my-2">
                  <span className="font-semibold my-2 text-[#777777]">
                    WhatsApp Chat:
                  </span>

                  <div className="flex items-around space-x-2 gap-3 cursor-pointer ">
                    <FaWhatsapp size={20} />
                    <div className="flex items-center space-x-2">
                      <a
                        href="https://wa.me/919997771334"
                        className="text-white no-underline "
                      >
                        +91 9997771334
                      </a>
                    </div>
                  </div>
                </div>
                {/* here  */}
                <div className="flex flex-col items-start my-2">
                  <span className="font-semibold my-2 text-[#777777]">
                    Enquiries
                  </span>

                  <div className="flex items-around space-x-2 gap-3 ">
                    <FaPhone size={20} />
                    <div className="flex items-center space-x-2 cursor-pointer ">
                      <a
                        href="https://wa.me/919997771334"
                        className="text-white no-underline "
                      >
                        +91 9997771334
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Links and Policies Section Container */}
          <div className="grid grid-cols-2 gap-4 md:col-span-2">
            {/* Links Section */}
            <div className="flex flex-col gap-2">
              <h3 className="font-bold mb-3 cursor-pointer hover:text-[#6aff41] text-left">
                Quick Links
              </h3>
              <ul className="space-y-2 text-[#777777] cursor-pointer font-bold mt-2 list-none p-0">
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Home</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/about-us" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>About Us</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/services" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Services</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/research-reports" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Research Reports</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/compliance" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Compliance</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/more/disclaimer" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Disclaimer</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/contact-us" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Contact Us</NavLink>
                </li>
              </ul>
            </div>

            {/* Policies Section */}
            <div className="flex flex-col gap-2">
              <h3 className="font-bold mb-3 cursor-pointer hover:text-[#fff] text-left">
                Policies and Compliance
              </h3>
              <ul className="space-y-2 cursor-pointer font-bold text-[#777777] list-none p-0">
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/more/sebi-terms-and-conditions" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>SEBI Circular Link</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/more/refund-policy" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Refund Policy</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/more/privacy-policy" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Privacy Policy</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/more/terms-and-conditions" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Terms and Conditions</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/more/customer-grievances" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Customer Grievances</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/compliance" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Compliance Audit</NavLink>
                </li>
                <li className="cursor-pointer hover:text-[#fff] space-y-2 mt-3">
                  <NavLink to="/research-reports" className={({ isActive }) => `${styles.footerLink} ${isActive ? styles.activeLink : ''}`} onClick={scrollToTop}>Report Link</NavLink>
                </li>
              </ul>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="flex flex-col gap-2 items-start md:items-center md:col-span-1">
            <h3 className="text-xl font-bold mb-2 text-left md:text-center">
              Experience Trading On The Go!
            </h3>
            <p className="text-sm mb-4 p-4 font-bold text-left md:text-center">
              Get real-time market insights & trade with ease.
            </p>
            <div className={styles.storeContainer}>
              <div className={styles.storeButton}>
                <a
                  href="https://play.google.com/store/apps/details?id=com.rpy.dilsetkwztwx"
                  target="_blank"
                >
                  <img
                    src={GoogleStoreImg}
                    alt="Get it on Google Play"
                    className="w-full h-auto"
                  />
                </a>
              </div>
              <div className={styles.storeButton}>
                <a
                  href="https://apps.apple.com/us/app/dil-se-trader/id6478790800"
                  target="_blank"
                >
                  <img
                    src={AppStoreImg}
                    alt="Download on the App Store"
                    className="w-full h-auto"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 text-center text-sm text-[#777777]">
          <p className="font-bold text-lg mt-4">©2025 Dil Se Trader</p>
          <p>All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
