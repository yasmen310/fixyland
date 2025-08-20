import React from "react";
import { Plus } from "lucide-react";

const StaffCard = ({ name, role, image }) => {
  return (
    <div className="rounded-t-lg overflow-hidden bg-white flex flex-col shadow-md">
      <div className="relative h-72 w-full">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        <button className="absolute bottom-3 right-3 bg-[#1F8F6A] text-white p-2 rounded-sm shadow-md hover:bg-green-700">
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg">{name}</h3>
        <p className="text-sm text-gray-500 mt-1">{role}</p>
      </div>
    </div>
  );
};

export default StaffCard;
