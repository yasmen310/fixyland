import React from "react";
import FoodDrinkFeatures from "./FoodDrinkFeatures";
import { FiArrowUpRight } from "react-icons/fi";

const FoodDrinkContent = () => {
  return (
    <div>
      <span className="inline-block px-4 py-1 text-sm font-semibold text-[#81BBA8] bg-[#FEFFFE] shadow-sm rounded-md mb-4">
        FOOD & DRINK
      </span>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug mb-6">
        Quality Food And Drink <br /> Your Trip Are Enjoyable
      </h2>
      <p className="text-gray-600 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean ac
        tortor at tellus feugiat congue quis ut nunc. Semper ac dolor vitae
        accumsan. Interdum hendrerit lacinia.
      </p>
      <FoodDrinkFeatures />
      <button className="flex items-center gap-2 mt-8 px-6 py-3 bg-[#1F8F6A] hover:cursor-pointer text-white font-medium rounded-lg shadow-md transition">
        Learn More Hotel <FiArrowUpRight size={18} />
      </button>
    </div>
  );
};

export default FoodDrinkContent;
