import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="bg-gradient-to-b from-black via-[#151a27] to-gray-700 text-gray-300 min-h-screen flex justify-center items-center !p-8 flex flex-col ">
      <div className=" w-full !p-2 rounded-2xl shadow-lg ">
      <h1 className="text-3xl font-bold text-center text-white">Gokul Chhabra</h1>
        <p className="text-center text-gray-400 !mt-1">SEBI Registered Research Analyst <span className="text-[#6aff41]">INH000014827</span></p>
      </div>

      <div className="!max-w-2xl w-full bg-[#151a27] !p-8 rounded-2xl shadow-lg border border-gray-600">
        
        <h2 className="text-2xl font-bold text-white text-center underline !mb-4">Privacy Policy</h2>
        
        <p className="!mt-4 text-lg ">Dear User,</p>
        <p className="!mt-2 text-md indent-8">At <span className="text-[#6aff41]">Dil Se Trader</span>, we prioritize the protection of your privacy and are dedicated to ensuring a transparent and secure experience for all users. Our privacy policy provides insights into how we handle and utilize the information we collect from you.</p>
        
        <h3 className="text-xl font-semibold text-white !mt-5">Information We Collect</h3>
        <p className="mt-2 text-md ">We gather essential personal details such as your name, email, phone number, and address. Additionally, we collect information about your interaction with our website through the use of cookies to enhance services and personalize your experience.</p>
        
        <h3 className="text-xl font-semibold text-white !mt-5">Data Protection & Sharing</h3>
        <p className="!mt-2 text-md ">We do not sell or disclose your personal information to third parties. We only share information with trusted service providers to optimize internal processes and marketing efforts, including the use of Google Analytics for insights.</p>
        
        <h3 className="text-xl font-semibold text-white !mt-5">Your Rights & Security</h3>
        <p className="!mt-2 text-md ">You have the option to opt out of marketing communications. We take necessary precautions to protect your data and ensure compliance with legal regulations.</p>
        
        <h3 className="text-xl font-semibold text-white !mt-6">Contact Us</h3>
        <p className="!mt-2 text-md ">For any inquiries regarding privacy, contact our CEO & Co-Founder, <span className="text-[#6aff41]">Gokul Chhabra</span>, via email at <a href="mailto:support@dilsetrader.in" className="text-[#6aff41] underline">support@dilsetrader.in</a> or call <span className="text-[#6aff41]">+919997771334</span>.</p>
        
        <p className="!mt-6 text-lg ">Sincerely,</p>
        <p className="text-lg indent-8 text-[#6aff41]">Dil Se Trader Team</p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
