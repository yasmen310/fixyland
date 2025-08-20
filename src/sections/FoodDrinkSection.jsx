import React from "react";
import FoodDrinkContent from "../components/FoodDrink/FoodDrinkContent";
import FoodDrinkImages from "../components/FoodDrink/FoodDrinkImages";

const FoodDrinkSection = () => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="container mx-auto lg:ps-15 grid md:grid-cols-2 [@media(max-width:1100px)]:grid-cols-1 gap-6 items-center justify-items-center">
        <FoodDrinkContent />
        <FoodDrinkImages />
      </div>
    </section>
  );
};

export default FoodDrinkSection;
