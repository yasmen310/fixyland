// Testimonial.jsx
import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import img1 from "../assets/images/260434.webp";
import img2 from "../assets/images/pool-party.jpg";
import customer from "../assets/images/Customer.webp";
import traveler from "../assets/images/Traveler.webp";
import guest from "../assets/images/guest.jpg";

import TestimonialImages from "../components/Testimonial/TestimonialImages";
import TestimonialHeader from "../components/Testimonial/TestimonialHeader";
import TestimonialCard from "../components/Testimonial/TestimonialCard";

const testimonials = [
  {
    quote: "Special treat to dine, It was wow experience food was really delicious!",
    name: "Bella Andrew",
    role: "Customer",
    image: customer,
  },
  {
    quote: "Amazing service! Staff were so friendly and the environment was wonderful.",
    name: "James Carter",
    role: "Guest",
    image: guest,
  },
  {
    quote: "A truly memorable experience. The atmosphere, the food, everything was top-notch!",
    name: "Sophia Lee",
    role: "Traveler",
    image: traveler,
  },
];

const Testimonial = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-[#FFFFFF] grid grid-cols-1 lg:grid-cols-[52%_35%] sm:grid-cols-2 gap-8 items-center justify-center px-6 py-12">
      <TestimonialImages img1={img1} img2={img2} />

      <div className="flex flex-col gap-4 me-6 h-full justify-center">
        <TestimonialHeader />
        <TestimonialCard testimonial={testimonials[index]} index={index} />
      </div>
    </section>
  );
};

export default Testimonial;
