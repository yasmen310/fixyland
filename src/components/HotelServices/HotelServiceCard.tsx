import React from "react";

interface HotelServiceCardProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
  image: string;
  isActive: boolean;
  onHover: () => void;
}

const HotelServiceCard: React.FC<HotelServiceCardProps> = ({ title, desc, icon, image, isActive, onHover }) => {
  return (
    <div
      className="relative rounded-2xl shadow-md p-6 bg-white overflow-hidden cursor-pointer"
      onMouseEnter={onHover}
    >
    
      <img
        src={image}
        alt={title}
        className={`absolute inset-0 w-full h-full object-cover rounded-2xl transition-all duration-700 ease-in-out
          ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full"}
        `}
      />


      <div
        className={`absolute inset-0 bg-[#469E82] rounded-2xl transition-all duration-700 ease-in-out
          ${isActive ? "opacity-80 translate-y-0" : "opacity-0 -translate-y-full"}
        `}
      ></div>

      <div className="relative z-10 flex flex-col h-full transition-colors duration-500">
        <div className={`mb-4 transition-colors duration-500 ${isActive ? "text-white" : "text-black"}`}>
          {icon}
        </div>
        <h3 className={`font-bold text-lg transition-colors duration-500 ${isActive ? "text-white" : "text-gray-800"}`}>
          {title}
        </h3>
        <p className={`text-sm mt-2 transition-colors duration-500 ${isActive ? "text-white" : "text-gray-500"}`}>
          {desc}
        </p>
      </div>
    </div>
  );
};

export default HotelServiceCard;
