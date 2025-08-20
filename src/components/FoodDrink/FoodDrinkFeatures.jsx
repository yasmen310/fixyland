import React from "react";
import { CheckCircle2 } from "lucide-react";

const features = [
  {
    title: "Free Breakfast, Tea & Coffee",
    desc: "All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator.",
  },
  {
    title: "Quality Foods & Drink",
    desc: "It uses a dictionary of over Latin words, combined with a handful of model sentence structures.",
  },
  {
    title: "Restorent & Bar",
    desc: "The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words.",
  },
];

const FoodDrinkFeatures = () => (
  <div className="space-y-6 mb-8">
    {features.map((item, i) => (
      <div key={i} className="flex items-start gap-3">
        <CheckCircle2 className="text-[#479D80] bg-[#BDD9D1] rounded-full flex-shrink-0 w-6 h-6" />
        <div>
          <h4 className="font-semibold text-gray-900">{item.title}</h4>
          <p className="text-gray-600 text-sm">{item.desc}</p>
        </div>
      </div>
    ))}
  </div>
);

export default FoodDrinkFeatures;
