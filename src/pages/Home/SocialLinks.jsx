import {
  FaYoutube,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
} from "react-icons/fa";

const SocialLinks = () => {
  const socialPlatforms = [
    { icon: <FaYoutube size={25} />, name: "CUET" },
    { icon: <FaYoutube size={25} />, name: "Trading" },
    { icon: <FaInstagram size={25} />, name: "Instagram" },
    { icon: <FaLinkedin size={25} />, name: "LinkedIn" },
    { icon: <FaTwitter size={25} />, name: "Twitter" },
    { icon: <FaFacebook size={25} />, name: "Facebook" },
  ];

  return (
    <div className="bg-black text-white w-full h-[50%] p-4 flex flex-col items-center justify-center gap-4">

      <div className="text-amber-500"><div className=" text-5xl font-bold bg-gradient-to-r from-lime-400 via-green-500 to-gray-600 bg-clip-text text-transparent">Find Gokul Chhabra on</div></div>
      <p className="text-gray-400 mt-2 font-bold"> Join our growing community of 5 Million+ followers across all popular social media platforms.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 mt-6 place-items-center">
      {socialPlatforms.map((platform, index) => (
     <div key={index} className="flex flex-col items-center space-y-2">
     <div className="bg-gradient-to-r from-lime-400 via-green-500 to-gray-600 p-3 rounded-full shadow-lg hover:scale-110 transition duration-300">

        {platform.icon}
      </div>
      <span className="text-gray-300 text-sm font-bold mt-2">{platform.name}</span>
    </div>
  ))}
     </div>
    </div>
  );
};

export default SocialLinks;
<div className="max-w-4xl mx-auto text-center p-10">



{/* Social Icons Grid */}
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 mt-6 place-items-center">
  
</div>
</div>