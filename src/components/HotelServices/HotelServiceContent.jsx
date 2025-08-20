import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const HotelServiceContent = () => {
  return (
    <div className="flex flex-col justify-center">
      <span className="bg-white w-fit px-4 py-1 rounded-md shadow-sm text-[#77B8A3] font-semibold tracking-wide mb-2">
        HOTEL SERVICES
      </span>

      <h2 className="text-4xl font-bold text-gray-900 mb-6">
        Get The Best Hotel Fixyland Services
      </h2>
      <p className="text-gray-600 mb-8">
        Nulla vitae ex nunc. Morbi quis purus convallis, fermentum hioon
        metus volutpat design sodales purus. Nunc quis an mauris etion eros
        vulputate mattis Nulla vitae ex nunc.
      </p>
      <button className="bg-[#1F8F6A] text-white px-6 py-3 rounded-md font-medium flex items-center gap-2 w-fit hover:cursor-pointer">
        View All <FiArrowUpRight size={18} />
      </button>
    </div>
  );
};

export default HotelServiceContent;
