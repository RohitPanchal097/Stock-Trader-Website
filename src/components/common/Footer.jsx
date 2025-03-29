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

import AppStoreImg from "../../assets/App-Store.png";
import GoogleStoreImg from "../../assets/Google-Play.png";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-5 cursor-default h-[100%] w-[100%]">
      <div className="max-w-7xl mx-auto p-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-14 ">
          {/* Social Media Section */}
          <div className="flex flex-col gap-2  flex-wrap ">
            <h3 className="text-base font-bold mb-3 ">
              Follow us on social media
            </h3>
            <div className="flex space-x-3 gap-2 cursor-pointer flex-wrap">
              <div className="p-2 border rounded-md hover:bg-[#6aff41] shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300">
                <FaYoutube size={20} />
              </div>
              <div className="p-2 border rounded-md p-2 border rounded-md hover:bg-[#6aff41] shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300">
                <FaTelegramPlane size={20} />
              </div>
              <div className="p-2 border rounded-md hover:bg-[#6aff41] shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300">
                <FaTwitter size={20} />
              </div>
              <div className="p-2 border rounded-md hover:bg-[#6aff41] shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300">
                <FaInstagram size={20} />
              </div>
              <div className="p-2 border rounded-md hover:bg-[#6aff41] shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300">
                <FaGooglePlay size={20} />
              </div>
              <div className="p-2 border rounded-md p-2 border rounded-md hover:bg-[#6aff41] shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300">
                <FaLinkedin size={20} />
              </div>
              <div className="p-2 border rounded-md p-2 border rounded-md hover:bg-[#6aff41] shadow-inner hover:shadow-neutral-50 hover:scale-125 transition duration-300">
                <FaWhatsapp size={20} />
              </div>
            </div>

            {/* contact us contaier  */}
            <div className="contactUs p-6 rounded-lg text-white max-w-xs my-4 flex flex-col gap-2 ">
              <h3 className="text-lg font-bold mb-4">Contact Us</h3>
              <div className="">
                <div className="flex items-center space-x-2 gap-3 cursor-pointer hover:text-[#6aff41]">
                  <FaEnvelope size={20} />
                  <a
                    href="mailto:support@dilsetrader.in"
                    className=" text-white no-underline hover:text-green-500 "
                  >
                    support@dilsetrader.in
                  </a>
                </div>
                {/* here  */}
                <div className="flex flex-col items-start my-2">
                  <span className="font-semibold my-2 text-[#777777]">
                    WhatsApp Chat:
                  </span>

                  <div className="flex items-around space-x-2 gap-3 cursor-pointer hover:text-[#6aff41]">
                    <FaWhatsapp size={20} />
                    <div className="flex items-center space-x-2">
                      <a
                        href="https://wa.me/919997771334"
                        className="text-white no-underline hover:text-green-500"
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

                  <div className="flex items-around space-x-2 gap-3 hover:text-[#6aff41]">
                    <FaPhone size={20} />
                    <div className="flex items-center space-x-2 cursor-pointer ">
                      <a
                        href="https://wa.me/919997771334"
                        className="text-white no-underline hover:text-[#6aff41"
                      >
                        +91 9997771334
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Links Section */}
          <div className="flex flex-col gap-2 items-center ">
            <h3 className="font-bold mb-3 cursor-pointer hover:text-[#6aff41]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-[#777777] cursor-pointer font-bold  mt-2">
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
               Home
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                About Us
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
               Services
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
               Research Reports
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                Compliance
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                Disclaimer
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                Contact Us
              </li>
              
            </ul>
          </div>

          <div className="flex flex-col gap-2  items-start justify-items-start">
            <h3 className="font-bold mb-3 cursor-pointer hover:text-[#6aff41]">
              Policies and Compliance
            </h3>
            <ul className="space-y-2 cursor-pointer font-bold text-[#777777]">
             
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                SEBI Circular Link
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                Refund Policy
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                Privacy Policy
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                Terms and Conditions
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                Customer Grievancesm
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                Compliance Audit
              </li>
              <li className="cursor-pointer hover:text-[#6aff41] space-y-2 mt-3">
                Report Link
              </li>
            </ul>
          </div>

          {/* QR Code Section */}
          <div className="flex flex-col gap-2 items-center  ">
            <h3 className="text-xl font-bold mb-4">
              Experience <span className="text-[#6aff41] ">Trading</span> On The
              Go!
            </h3>
            <p className="text-sm mb-4 p-4 text-[#6aff41] font-bold ">
              Get real-time market insights & trade with ease.
            </p>
            <div className="flex flex-col justify-around items-center gap-4">
              <div className="p-2 border rounded-lg hover:scale-105 transition duration-300 shadow-lg w-[60%] h-[50] md:w-[90%] lg:w-[100%]">
                <a href="">
                  <img src={GoogleStoreImg} alt="Get it on Google Play"  />
                </a>
              </div>
              <div className="p-2 border rounded-lg hover:scale-105 transition duration-300 shadow-lg w-[60%] h-[50] md:w-[90%] lg:w-[100%]">
                <a href="" >
                  <img src={AppStoreImg} alt="Download on the App Store"  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 text-center text-sm text-[#777777]">
          <p className=" font-bold text-lg mt-4">©2025 Dil Se Trader</p>
          <p>All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
