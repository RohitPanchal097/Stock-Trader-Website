import React from "react";

const features = [
  {
    title: "Trading Journal",
    desc: "Record trades, improve & become profitable.",
    icon: (
      <svg
        xmlSpace="preserve"
        style={{ enableBackground: "new 0 0 512 512" }}
        viewBox="0 0 512 512"
        y="0"
        x="0"
        height="36"
        width="36"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        className="group-hover:opacity-100 absolute right-[10%] top-[50%] translate-y-[-50%] opacity-20 transition group-hover:scale-110 duration-300"
      >
        <g>
          <path
            fill="#ffffff"
            d="M135.169 91.902c16.83 0 30.474-13.649 30.474-30.485 0-11.22-13.533-36.418-22.563-51.981-3.524-6.075-12.297-6.075-15.822 0-9.029 15.563-22.563 40.761-22.563 51.981 0 16.836 13.644 30.485 30.474 30.485zM256 91.902c16.83 0 30.474-13.649 30.474-30.485 0-11.22-13.533-36.418-22.563-51.981-3.524-6.075-12.297-6.075-15.822 0-9.029 15.563-22.563 40.761-22.563 51.981 0 16.836 13.643 30.485 30.474 30.485zM376.83 91.902c16.83 0 30.474-13.649 30.474-30.485 0-11.22-13.533-36.418-22.563-51.981-3.525-6.075-12.297-6.075-15.822 0-9.029 15.563-22.563 40.761-22.563 51.981 0 16.836 13.644 30.485 30.474 30.485zM118.391 116.951c-7.454 0-13.497 6.045-13.497 13.502v108.924h60.55V130.454c0-7.457-6.042-13.502-13.497-13.502h-33.556zM239.221 116.951c-7.454 0-13.497 6.045-13.497 13.502v108.924h60.55V130.454c0-7.457-6.043-13.502-13.497-13.502h-33.556zM360.052 116.951c-7.454 0-13.497 6.045-13.497 13.502v108.924h60.55V130.454c0-7.457-6.043-13.502-13.497-13.502h-33.556z"
          />
        </g>
      </svg>
    ),
    bg: "#673ab7",
    shadow: "#2196f3",
  },
  { title: "Market Pulse", desc: "Find hot stocks in Live Market.", icon: "📈", bg: "#29314f", shadow: "#f44336" },
  { title: "FII-DII Data", desc: "Insights into FIIs and DIIs positioning.", icon: "📊", bg: "#3cef43", shadow: "#6aff41" },
  { title: "Watchlist", desc: "Monitor stocks with custom watchlist.", icon: "📌", bg: "#151a27", shadow: "#777777" },
  { title: "Calendar", desc: "Use calendar to spot market volatility.", icon: "📅", bg: "#0c0d0d", shadow: "#8f8f8f" },
  { title: "Calculator", desc: "Manage risk & position with our custom calculators.", icon: "🧮", bg: "#0d0d0d", shadow: "#3cef43" },
  { title: "Trade Tutor", desc: "A complete guide & tutorial of all TradeFinder features.", icon: "📚", bg: "#777777", shadow: "#151a27" },
  { title: "Games", desc: "Real-world trading simulation toolkit.", icon: "🎮", bg: "#8f8f8f", shadow: "#2196f3" },
  { title: "Index Mover", desc: "See which stocks move the index.", icon: "📊", bg: "#3cef43", shadow: "#f44336" },
];

const MissionAndVision = () => {
  return (
    <div className="bg-black text-white p-4">
      <h2 className="text-center text-2xl font-bold mb-6">Why Choose TradeFinder?</h2>

      <div className="grid grid-cols-1 w-[700px] sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto px-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`group w-full rounded-lg bg-[#673ab7] p-5 transition relative duration-300 cursor-pointer hover:translate-y-[3px]`}
            style={{
              backgroundColor: feature.bg,
              boxShadow: `0 -8px 0px 0px ${feature.shadow}`,
            }}
          >
            <p className="text-white text-2xl">{feature.icon}</p>
            <h3 className="text-white text-md font-semibold">{feature.title}</h3>
            <p className="text-white text-xs">{feature.desc}</p>
            {typeof feature.icon === "object" && feature.icon}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MissionAndVision;


/* From Uiverse.io by uctteam */ 
{/* <div class="grid grid-cols-2 w-[700px] gap-2 max-[500px]:grid-cols-1 px-3">
  
</div> 
<div
    class="group w-full rounded-lg bg-[#673ab7] p-5 transition relative duration-300 cursor-pointer hover:translate-y-[3px] hover:shadow-[0_-8px_0px_0px_#2196f3]"
  >
    <p class="text-white text-2xl">{feature.title}</p>
    <p class="text-white text-sm">{feature.desc}</p>

  </div>
  <div
    class="group w-full rounded-lg bg-[rgb(41,49,79)] p-5 transition relative duration-300 cursor-pointer hover:translate-y-[3px] hover:shadow-[0_-8px_0px_0px_rgb(244,67,54)]"
  >
    <p class="text-white text-2xl">1999</p>
    <p class="text-white text-sm">lorem</p>

    <svg
      class="group-hover:opacity-100 absolute right-[10%] top-[50%] translate-y-[-50%] opacity-20 transition group-hover:scale-110 duration-300"
      xml:space="preserve"
      style="enable-background:new 0 0 512 512"
      viewBox="0 0 405.333 405.333"
      y="0"
      x="0"
      height="36"
      width="36"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        <path
          class=""
          data-original="#000000"
          opacity="1"
          fill="#ffffff"
          d="M202.667 0C117.333 0 32 10.667 32 85.333V288c0 41.173 33.493 74.667 74.667 74.667l-32 32v10.667h47.573l42.667-42.667h80.427L288 405.333h42.667v-10.667l-32-32c41.173 0 74.667-33.493 74.667-74.667V85.333C373.333 10.667 296.96 0 202.667 0zm-96 320c-17.707 0-32-14.293-32-32s14.293-32 32-32 32 14.293 32 32-14.294 32-32 32zm74.666-149.333H74.667V85.333h106.667v85.334zM298.667 320c-17.707 0-32-14.293-32-32s14.293-32 32-32 32 14.293 32 32-14.294 32-32 32zm32-149.333H224V85.333h106.667v85.334z"
        ></path>
      </g>
    </svg>
  </div> */}