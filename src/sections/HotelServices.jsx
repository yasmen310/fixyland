import React, { useState } from "react";
import img1 from "../assets/images/FitnessCenter.jpg";
import img2 from "../assets/images/Jacuzzi.jpg";
import img3 from "../assets/images/SwimmingPool.jpg";
import img4 from "../assets/images/foot-treatment.webp";
import HotelServiceContent from "../components/HotelServices/HotelServiceContent";
import HotelServiceCard from "../components/HotelServices/HotelServiceCard";

const services = [
  {
    title: "Fitness Center",
    desc: "orem npsum dolor sit conse cteturs adipisicorem npsum dolor sit conse cteturs adipiscin",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
        className="w-10 h-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 19a4 4 0 100-8 4 4 0 000 8zm6-8a4 4 0 100 8 4 4 0 000-8zm-6 0V5m6 6l3-3m0 0l-3-3m3 3H9"
        />
      </svg>
    ),
    image: img1,
  },
  {
    title: "Jacuzzi",
    desc: "orem npsum dolor sit conse cteturs adipisicorem npsum dolor sit conse cteturs adipiscin",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
        className="w-10 h-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 20h12a2 2 0 002-2V9a2 2 0 00-2-2h-2V5a2 2 0 10-4 0v2H6a2 2 0 00-2 2v9a2 2 0 002 2z"
        />
      </svg>
    ),
    image: img2,
  },
  {
    title: "Swimming Pool",
    desc: "orem npsum dolor sit conse cteturs adipisicorem npsum dolor sit conse cteturs adipiscin",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
        className="w-10 h-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16c1.333-1.333 2.667-1.333 4 0s2.667 1.333 4 0
             2.667-1.333 4 0 2.667 1.333 4 0M3 20
             c1.333-1.333 2.667-1.333 4 0s2.667 1.333
             4 0 2.667-1.333 4 0 2.667 1.333 4 0"
        />
      </svg>
    ),
    image: img3,
  },
  {
    title: "SPA Treatments",
    desc: "orem npsum dolor sit conse cteturs adipisicorem npsum dolor sit conse cteturs adipiscin",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
        className="w-10 h-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 14c2.21 0 4-1.343 4-3s-1.79-3-4-3
             -4 1.343-4 3 1.79 3 4 3zm0 0v5m0-5
             c-2.5 0-4.5 1.5-5 4m5-4
             c2.5 0 4.5 1.5 5 4"
        />
      </svg>
    ),
    image: img4,
  },
];

const HotelServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 px-6">
        <HotelServiceContent />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <HotelServiceCard
              key={idx}
              title={service.title}
              desc={service.desc}
              icon={service.icon}
              image={service.image}
              isActive={idx === activeIndex}
              onHover={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>

      <div className="mt-15">
        <p className="text-[#c6cac6] text-center font-medium">
          Call us Today: (+1) 987 654 3210 <span className="mx-3"> OR</span> Email us: info@domain.com
        </p>
      </div>
    </section>
  );
};

export default HotelServices;
