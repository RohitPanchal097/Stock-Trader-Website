import React from "react";
import { motion } from "framer-motion";


const PhilosophyCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-100 bg-gradient-to-b from-black to-[#222222] mx-4 text-white"
    >
      <h2 className="text-3xl font-bold text-center mb-4 mr-4 mt-4 text-white ">Trading Philosophy and Methodology</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl w-full mb-4 p-4 ">
        {/* Starter Plan */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-[#333333] shadow-lg rounded-2xl py-4 px-4 flex flex-col items-start border border-gray-600"
        >
    
          <p className="text-2xl font-bold my-2 text-white ">Strategic Trading Approach</p>
          <ul className="space-y-2 text-sm text-gray-300 my-4 py-2 px-0">

            <li>✔ Precision & Timing</li>
            <li>✔ Advanced Charting</li>
            <li>✔ Risk Management</li>
          </ul>

        </motion.div>

        {/* Growth Plan */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="bg-gradient-to-b from-[#6aff41] to-[#444444] text-white shadow-lg rounded-2xl px-4 flex flex-col items-center transform scale-120 z-2"
        >
          
          <p className="text-2xl font-bold my-2 text-black">Uncover hidden market opportunitiesh</p>
          <ul className="space-y-2 text-sm my-4 px-0">
            <li>Trades with precision, relying on meticulous technical analysis</li>
            <li>✔ Uses a strategic approach to identify strong entry and exit points</li>
            <li>✔ Specializes in 3-line break charts and inverse charts to uncover hidden trends</li>
            <li>✔ Transforms market movements into profitable trades with sharp insights. 🚀</li>
            <li>✔ Enhanced security</li>
          </ul>
      
        </motion.div>

        {/* Enterprise Plan */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-[#333333] shadow-lg rounded-2xl px-4 py-4 flex flex-col items-center border border-gray-600"
        >
          
          <p className="text-2xl font-bold my-2 text-white">Psychological Aspect of Trading</p>
          <ul className="space-y-2 text-sm text-gray-300 my-4 px-0 py-2">
            <li >✔ Stresses the importance of mental stability in trading decisions.</li>
            <li >✔ Helps traders seize short-term trends while effectively managing risks.</li>
            <li >✔ Encourages a balanced mindset to navigate market volatility with confidence.</li>
          </ul>
         
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PhilosophyCard;
