import React from "react";

const MarqueeBanner = () => {
  const items = ["Relax", "Enjoy", "Luxury Hotel", "Hotel & Resort","Holiday Booking"];

  return (
    <div className="relative w-full overflow-hidden py-20 sm:py-28 md:py-32 lg:py-40">
      <div className="absolute top-[30%] -left-[40%] w-[300%] sm:-left-[35%] sm:w-[280%] md:-left-[30%] md:w-[260%] lg:-left-[25%] lg:w-[250%] -rotate-2 bg-[#272727] py-3 sm:py-4 md:py-5 lg:py-6">
        <div className="flex gap-6 sm:gap-8 md:gap-10 lg:gap-12 animate-marquee-right whitespace-nowrap">
          {Array(8).fill(items).flat().map((text, i) => (
            <div
              key={`black-${i}`}
              className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6 text-lg sm:text-2xl md:text-4xl lg:text-5xl font-extrabold text-transparent stroke-white"
            >
              <span>{text}</span>
              <div className="w-5 sm:w-6 md:w-7 lg:w-8 h-5 sm:h-6 md:h-7 lg:h-8 rounded-full bg-[#1D1D1D] flex items-center justify-center">
                <div className="w-2 sm:w-2.5 md:w-3 lg:w-3.5 h-2 sm:h-2.5 md:h-3 lg:h-3.5 bg-[#FFFFFF] rotate-45"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-[60%] -left-[40%] w-[300%] sm:-left-[35%] sm:w-[280%] md:-left-[30%] md:w-[260%] lg:-left-[25%] lg:w-[250%] rotate-6 bg-[#1F8F6A] py-3 sm:py-4 md:py-5 lg:py-6">
        <div className="flex gap-6 sm:gap-8 md:gap-10 lg:gap-12 animate-marquee-left whitespace-nowrap">
          {Array(8).fill(items).flat().map((text, i) => (
            <div
              key={`green-${i}`}
              className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6 text-lg sm:text-2xl md:text-4xl lg:text-5xl font-extrabold text-transparent stroke-white"
            >
              <span>{text}</span>
              <div className="w-5 sm:w-6 md:w-7 lg:w-8 h-5 sm:h-6 md:h-7 lg:h-8 rounded-full bg-[#1F8665] flex items-center justify-center">
                <div className="w-2 sm:w-2.5 md:w-3 lg:w-3.5 h-2 sm:h-2.5 md:h-3 lg:h-3.5 bg-[#FCFDFD] rotate-45"></div>
              </div>
            </div>
          ))}

          
        </div>
        
      </div>
    </div>
  );
};

export default MarqueeBanner;
