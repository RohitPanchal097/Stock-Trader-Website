// import React from 'react'

// const HeroSection = () => {
//   return (
//     <div>HeroSection</div>
//   )
// }

// export default HeroSection

// import React, { useEffect, useRef, useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import SocialLinks from "./SocialLinks";  
// import Footer from "../../components/common/Footer";
// const HeroSection = () => {
//   const interactiveRef = useRef(null);
//   const [curX, setCurX] = useState(0);
//   const [curY, setCurY] = useState(0);
//   const [tgX, setTgX] = useState(0);
//   const [tgY, setTgY] = useState(0);
//   const [isSafari, setIsSafari] = useState(false);
//   // Detect Safari for blur handling
//   useEffect(() => {
//     setIsSafari(/^((?!chrome|android).)*safari/i.test(navigator.userAgent));
//   }, []);
//   // Mouse move event listener
//   useEffect(() => {
//     const handleMouseMove = (event) => {
//       setTgX(event.clientX);
//       setTgY(event.clientY);
//     };
//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);
//   // Smooth animation using requestAnimationFrame
//   useEffect(() => {
//     let animationFrame;
//     const moveEffect = () => {
//       setCurX((prev) => prev + (tgX - prev) / 10);
//       setCurY((prev) => prev + (tgY - prev) / 10);
//       if (interactiveRef.current) {
//         interactiveRef.current.style.transform = `translate(${curX}px, ${curY}px)`;
//       }
//       animationFrame = requestAnimationFrame(moveEffect);
//     };
//     animationFrame = requestAnimationFrame(moveEffect);
//     return () => cancelAnimationFrame(animationFrame);
//   }, [tgX, tgY]);
//   return (
//     <div
//       className="position-relative vh-50 overflow-hidden"
//       style={{
//         background: "linear-gradient(40deg, rgb(0, 0, 0), rgb(9, 37, 2))",
//       }}
//     >
//       {/* Blur Effect */}
//       <svg className="d-none">
//         <defs>
//           <filter id="blurEffect">
//             <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
//             <feColorMatrix
//               in="blur"
//               type="matrix"
//               values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -8"
//               result="goo"
//             />
//             <feBlend in="SourceGraphic" in2="goo" />
//           </filter>
//         </defs>
//       </svg>
//       {/* Gradient Layers */}
//       <div
//         className="position-absolute w-100 h-100"
//         style={{
//           filter: isSafari ? "blur(20px)" : "url(#blurEffect) blur(40px)",
//         }}
//       >
//         <div
//           className="position-absolute w-50 h-50 rounded-circle"
//           style={{
//             background:
//               "radial-gradient(circle, rgba(0, 51, 21, 0.8) 0%, rgba(18, 255, 77, 0) 50%)",
//             mixBlendMode: "hard-light",
//             top: "25%",
//             left: "25%",
//           }}
//         />
//         <div
//           className="position-absolute w-50 h-50 rounded-circle"
//           style={{
//             background:
//               "radial-gradient(circle, rgba(18, 110, 0, 0.8) 0%, rgba(177, 255, 74, 0) 50%)",
//             mixBlendMode: "soft-light",
//             top: "25%",
//             left: "35%",
//           }}
//         />
//         <div
//           className="position-absolute w-50 h-50 rounded-circle"
//           style={{
//             background:
//               "radial-gradient(circle, rgba(191, 240, 15, 0.8) 0%, rgba(100,220,255,0) 50%)",
//             mixBlendMode: "hard-light",
//             top: "30%",
//             left: "45%",
//           }}
//         />
//         {/* Interactive Element (Follows Mouse) */}
//         <div
//           ref={interactiveRef}
//           className="position-absolute w-100 h-100"
//           style={{
//             background:
//               "radial-gradient(circle,rgb(16, 61, 3) 0%, rgba(140,100,255,0) 50%)",
//             mixBlendMode: "hard-light",
//             top: "-50%",
//             left: "-50%",
//             opacity: 0.7,
//           }}
//         />
//       </div>
//       {/* Text Content */}
//       <div className="position-relative d-flex justify-content-center align-items-center vh-100 text-white text-center">
//         <div>
//         {/* <SocialLinks /> */}
      
//         </div>
//       </div>
//     </div>
//   );
// };
// export default HeroSection;