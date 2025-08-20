import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const OfferCard = ({ image, discount, title }) => {
  return (
    <div className="relative rounded-xl overflow-hidden group hover:cursor-pointer w-full md:w-1/2">
      <img
        src={image}
        alt={title}
        className="w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-500"
      />

      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

      <div className="absolute inset-0 p-6 flex flex-col justify-between">
        <span
          className="self-start border border-white text-white text-xs font-semibold px-2 py-1 rounded transition 
                 group-hover:bg-white group-hover:text-black group-hover:border-transparent"
        >
          {discount} Off
        </span>

        <div>
          <h3 className="text-white font-bold text-2xl leading-snug mb-4">
            {title}
          </h3>
          <button className="bg-white text-gray-900 font-semibold px-4 py-2 rounded-md flex items-center gap-2 hover:cursor-pointer transition">
            Book Now <FiArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
