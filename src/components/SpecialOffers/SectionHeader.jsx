import React from "react";

const SectionHeader = ({ tag, title }) => {
  return (
    <div className="text-center mb-10">
      <span className="bg-white text-[#4FA383] text-xs font-semibold px-4 py-1 rounded-md shadow-sm tracking-wide">
        {tag}
      </span>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-4">
        {title}
      </h2>
    </div>
  );
};

export default SectionHeader;
