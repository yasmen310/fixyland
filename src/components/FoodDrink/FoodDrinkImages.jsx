import React from "react";
import img1 from "../../assets/images/food.webp";
import img2 from "../../assets/images/drink.jpg";

const FoodDrinkImages = () => {
  return (
    <div className="relative flex gap-3 [@media(max-width:1100px)]:justify-center">
      <img
        src={img1}
        alt="Food"
        className="rounded-2xl shadow-md object-cover w-60 h-[460px] mt-16 animate-float"
      />
      <img
        src={img2}
        alt="Drink"
        className="rounded-2xl shadow-md object-cover w-60 h-[460px] animate-float-reverse"
      />
      <div className="absolute top-[80%] left-[40%] -translate-x-1/2 bg-white shadow-md rounded-2xl px-5 py-6 gap-3">
        <p className="text-sm text-center font-medium text-[#94C4B3] mb-3">
          Popular Client
        </p>
        <div className="flex -space-x-2">
          {[
            "https://randomuser.me/api/portraits/men/1.jpg",
            "https://randomuser.me/api/portraits/women/2.jpg",
            "https://randomuser.me/api/portraits/men/3.jpg",
            "https://randomuser.me/api/portraits/men/1.jpg",
            "https://randomuser.me/api/portraits/women/2.jpg",
            "https://randomuser.me/api/portraits/men/3.jpg",
          ].map((src, i) => (
            <img
              key={i}
              src={src}
              alt="client"
              className="w-8 h-8 rounded-full border-2 border-white"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodDrinkImages;
