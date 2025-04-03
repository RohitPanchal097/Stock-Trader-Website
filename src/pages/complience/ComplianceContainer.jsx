import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, ShieldCheck, AlertTriangle, FileText, Code, Users } from "lucide-react";

const compliancePoints = [
  {
    title: "Nature of Services",
    icon: <FileText className="text-[#6aff41]" />,
    details: [
      "Equity Market Research (Stock-specific reports, sector analysis)",
      "Model Portfolio Recommendations",
      "Technical & Fundamental Analysis",
      "Daily & Weekly Market Insights",
    ],
  },
  {
    title: "Fee Structure & Payment Norms",
    icon: <ShieldCheck className="text-[#6aff41]" />,
    details: [
      "Maximum fee per individual or HUF client: ₹1,50,000 per annum",
      "Advance payment: Allowed for up to one quarter",
      "Refund Policy: Prorata refund in case of premature service termination",
      "Fee Collection: Through SEBI’s Centralized Fee Collection Mechanism (CeFoCM)",
    ],
  },
  {
    title: "Risk Disclosure & Disclaimer",
    icon: <AlertTriangle className="text-[#6aff41]" />,
    details: [
      "Investment in securities is subject to market risks.",
      "Past performance does not guarantee future returns.",
      "We do not provide any guaranteed returns or execute trades on behalf of clients.",
      "Our research reports are solely for educational and informational purposes.",
    ],
  },
  {
    title: "Audit & Record-Keeping",
    icon: <Users className="text-[#6aff41]" />,
    details: [
      "We conduct an Annual Compliance Audit in line with SEBI regulations.",
      "All KYC records and client interactions are maintained for five years.",
    ],
  },
  {
    title: "AI & Technology Disclosures",
    icon: <Code className="text-[#6aff41]" />,
    details: [
      "If we use AI-based research tools, we disclose the extent of AI involvement in our reports.",
      "Client data remains confidential, secure, and protected as per SEBI guidelines.",
    ],
  },
];

const SEBICompliance = () => {
  return (
    <div className="bg-[#0d0d0d] text-white !py-16 !px-6 md:!px-16 lg:!px-32 min-h-screen flex flex-col items-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c14] via-[#151a27] to-[#0a0a0a] opacity-90"></div>
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#3cef43]/20 via-[#3cef43]/5 to-[#0a0a0a] blur-3xl"></div>
      
      <motion.h2
        initial={{ opacity: 0.5, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl font-bold text-[#6aff41] text-center !mb-8 "
      >
        Compliance with SEBI Guidelines
      </motion.h2>
      
      <div className="w-full max-w-4xl !space-y-6 relative z-10">
        {compliancePoints.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            className="bg-[#151a27]/30 backdrop-blur-lg !p-6 rounded rounded-2xl shadow-lg border border-gray-700 hover:shadow-green-500/20 transition-transform hover:scale-105"
          >
            <div className="flex items-center !gap-4 !mb-4">
              <div className="!p-3 bg-black rounded rounded-full border border-gray-700 shadow-md">
                {item.icon}
              </div>
              <h3 className="text-2xl font-semibold text-[#6aff41]">{item.title}</h3>
            </div>
            <ul className="text-gray-300 !space-y-2">
              {item.details.map((detail, i) => (
                <li key={i} className="flex items-start text-sm">
                  <span className="!w-2 !h-2  rounded rounded-full bg-[#3cef43]  !mx-4"></span>
                  {detail}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SEBICompliance;
