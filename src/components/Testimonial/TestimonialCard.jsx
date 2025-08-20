import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const TestimonialCard = ({ testimonial, index }) => {
  return (
    <div className="bg-[#E9F0EC] p-6 rounded-xl shadow-md flex-1 flex flex-col justify-center">
      <div className="overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex mb-3 text-yellow-400 text-lg">
              {Array(5)
                .fill("")
                .map((_, i) => (
                  <span key={i}>★</span>
                ))}
            </div>
            <p className="text-gray-600 mb-4">"{testimonial.quote}"</p>
            <div className="flex items-center gap-4 border-t border-[#dadada] pt-4">
              <div className="relative">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="absolute -top-1 -right-1 bg-white w-6 h-6 flex items-center justify-center rounded-full shadow-md">
                  <FaQuoteLeft className="w-2 h-2" />
                </div>
              </div>

              <div>
                <p className="font-semibold text-gray-800">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TestimonialCard;
