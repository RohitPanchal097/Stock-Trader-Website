import React from 'react';

const features = [
  { title: "Trading Journal", desc: "Record trades, improve & become profitable.", icon: "📒" },
  { title: "Market Pulse", desc: "Find hot stocks in Live Market.", icon: "📈" },
  { title: "FII-DII Data", desc: "Insights into FIIs and DIIs positioning.", icon: "📊", highlight: true },
  { title: "Watchlist", desc: "Monitor stocks with custom watchlist.", icon: "📌" },
  { title: "Calendar", desc: "Use calendar to spot market volatility.", icon: "📅" },
  { title: "Calculator", desc: "Manage risk & position with our custom calculators.", icon: "🧮" },
  { title: "Trade Tutor", desc: "A complete guide & tutorial of all TradeFinder features.", icon: "📚" },
  { title: "Games", desc: "Real-world trading simulation toolkit.", icon: "🎮" },
  { title: "Index Mover", desc: "See which stocks move the index.", icon: "📊" },
];

const MissionAndVision = () => {
  return (
    <div className="bg-black text-white p-4 my-4">
      <h2 className="text-center text-2xl font-bold mb-6">Why Choose TradeFinder?</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`p-4 h-28 flex flex-col justify-center rounded-lg border border-gray-700 bg-gray-900 text-left transition-all duration-300 ${
              feature.highlight ? "border-blue-500 shadow-lg shadow-blue-500/50" : "hover:border-gray-500 hover:shadow-md"
            }`}
          >
            <span className="text-xl">{feature.icon}</span>
            <h3 className="text-sm font-semibold">{feature.title}</h3>
            <p className="text-xs text-gray-400">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MissionAndVision;