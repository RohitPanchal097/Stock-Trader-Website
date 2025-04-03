import React from "react";
import { motion } from "framer-motion";  // Import Framer Motion
import { ArrowDownToLine, BarChart4, TrendingUp, PieChart, Calendar, FileText } from 'lucide-react';

const reportData = [
  {
    title: "Daily Market Analysis",
    frequency: "Published every trading day",
    points: [
      "Market opening and closing trends",
      "Key support & resistance levels",
      "Sector-wise performance",
      "Major global & domestic news impact",
    ],
    buttonText: "Download Report",
    icon: <BarChart4 className="text-[#6aff41]" />, 
    accentColor: "#6aff41",
  },
  {
    title: "Weekly Market Outlook",
    frequency: "Published every Sunday",
    points: [
      "Weekly market performance summary",
      "Upcoming events & impact analysis",
      "Stock recommendations for the upcoming week",
      "Sector & industry trends",
    ],
    buttonText: "Download Report",
    icon: <Calendar className="text-[#3cef43]" />, 
    accentColor: "#3cef43",
  },
  {
    title: "Stock-Specific Research Reports",
    frequency: "As per market developments",
    points: [
      "Fundamental & technical analysis of specific stocks",
      "Key financial metrics, valuation & growth potential",
      "Short-term & long-term investment insights",
    ],
    buttonText: "Download Report",
    icon: <TrendingUp  className="text-[#3cef43]" />, 
    accentColor: "#3cef43",
  },
  {
    title: "Model Portfolio Recommendations",
    subtitle: "(As per SEBI Guidelines)",
    frequency: "Monthly updates",
    points: [
      "Pre-defined investment baskets based on risk profile",
      "Stock weightages & selection rationale",
      "Performance tracking against benchmark indices",
      "Rebalancing recommendations",
    ],
    buttonText: "Download Report",
    icon: <PieChart  className="text-[#3cef43]" />, 
    accentColor: "#3cef43",
  },
  {
    title: "Sector & Thematic Reports",
    frequency: "Monthly & quarterly updates",
    points: [
      "In-depth analysis of specific sectors (e.g., IT, Banking, FMCG)",
      "Impact of economic & policy changes on industries",
      "Future trends & investment opportunities",
    ],
    buttonText: "Download Report",
    icon: <FileText  className="text-[#3cef43]" />, 
    accentColor: "#3cef43",
  },
];

const ResearchContainer = () => {
  return (
    <motion.div 
      className="bg-[#0d0d0d] text-white !py-14 !px-6 md:!px-16 lg:!px-32 min-h-screen min-h-full flex flex-col items-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Background Effects with Animation */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-[#0c0c14] via-[#151a27] to-[#0a0a0a] opacity-90"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      ></motion.div>
      
      {/* Primary Glow Effect */}
      <motion.div 
        className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#3cef43]/20 via-[#3cef43]/5 to-transparent blur-3xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      ></motion.div>
      
      {/* Secondary Accent Glow */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#6aff41]/10 via-[#151a27]/30 to-transparent blur-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      ></motion.div>

      <motion.div className="!max-w-4xl w-full !space-y-10 relative z-10 bg-transparent">
        {reportData.map((report, index) => (
          <motion.div
            key={index}
            className={`relative !bg-[#151a27]/40 backdrop-blur-lg !p-6 rounded rounded-2xl shadow-xl border border-gray-700 transition-all hover:scale-[1.05] hover:shadow-green-500/20 ${
              index % 2 === 0 ? 'md:!ml-auto md:!w-3/4' : 'md:!mr-auto md:!w-3/4'
            }`}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="flex items-center !gap-4 !mb-4">
              <div className="!p-3 bg-black rounded rounded-full border border-gray-700 shadow-md">
                {report.icon}
              </div>
              <div>
                <h3 className="!text-2xl font-semibold text-[#6aff41] !drop-shadow-lg">{report.title}</h3>
                {report.subtitle && (
                  <p className="text-sm text-gray-400">{report.subtitle}</p>
                )}
                <p className="text-gray-400 text-sm">{report.frequency}</p>
              </div>
            </div>
            <ul className="text-gray-300 !mb-6 !space-y-2">
              {report.points.map((point, i) => (
                <li key={i} className="flex items-start text-sm">
                  <span className="!w-2 !h-2 rounded rounded-full bg-[#3cef43] !mt-2 !mr-2"></span>
                  {point}
                </li>
              ))}
            </ul>
            <motion.button 
              className="w-full bg-gradient-to-r from-[#3cef43] to-[#6aff41] text-black !py-2 rounded rounded-xl font-medium flex items-center justify-center !gap-2 hover:from-[#6aff41] hover:to-[#3cef43] transition-all shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowDownToLine size={16} /> {report.buttonText}
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default ResearchContainer;
