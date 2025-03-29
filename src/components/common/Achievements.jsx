// import React from 'react'

// const Achievements = () => {
//   return (
//     <div>Achievements</div>
//   )
// }

// export default Achievements

import { FaRegUser, FaStar } from "react-icons/fa";
import { MdLooksOne } from "react-icons/md";
import { BiCodeBlock } from "react-icons/bi";



const stats = [
  {
    icon: <FaRegUser className="text-lime-500 text-2xl inset-shadow-sm mt-2" />, 
    value: "100M+",
    text: "Traders and investors use our platform."
  },
  {
    icon: <MdLooksOne className="text-lime-500 text-2xl inset-shadow-sm  mt-2" />, 
    value: "#1",
    text: "Top website in the world when it comes to all things investing.",
    highlight: "Top website"
  },
  {
    icon: <FaStar className="text-lime-500 text-2xl  mt-2" />, 
    value: "1.5M+",
    text: "Mobile reviews with 4.9 average rating. No other fintech apps are more loved."
  },
  {
    icon: <BiCodeBlock className="text-lime-500 text-2xl mt-2 shadow-lg" />, 
    value: "10M+",
    text: "Custom scripts and ideas shared by our users.",
    highlight: "scripts and ideas"
  }
];

export default function Achievements() {
  return (
    <div className="bg-black text-white flex flex-wrap justify-center gap-10">
      {stats.map((stat, index) => (
        <div key={index} className="flex flex-col items-start max-w-[250px]">
          <div className="flex items-center">
            <span className="text-3xl font-bold">{stat.value}</span>
            {stat.icon}
          </div>
          <p className="text-gray-400">
            {stat.text.split(stat.highlight || "").map((part, i) => (
              <span key={i}>
                {i > 0 && <span className="text-lime-400 font-semibold">{stat.highlight}</span>}
                {part}
              </span>
            ))}
          </p>
        </div>
      ))}
    </div>
  );
}
