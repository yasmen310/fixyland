import React from "react";
import { motion } from "framer-motion";

const TestimonialImages = ({ img1, img2 }) => {
  return (
    <div className="relative max-w-10/12 flex justify-center items-center">
      <img
        src={img1}
        alt="Hotel"
        className="w-full h-[300px] sm:h-[400px] object-cover rounded-2xl shadow-lg"
      />

      <motion.img
        src={img2}
        alt="Pool Party"
        className="absolute w-32 h-24 xs:left-[85%] xs:top-[60%] sm:left-[10%] sm:top-[40%] md:left-[20%] md:top-[40%] lg:left-[30%] lg:top-[40%] xl:left-[85%] xl:top-[60%]  sm:w-48 sm:h-32 object-cover rounded-xl shadow-2xl border-4 border-white"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 3, -3, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default TestimonialImages;
