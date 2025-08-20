import React from "react";
import StaffCard from "../components/StaffSection/StaffCard";
import StaffHeader from "../components/StaffSection/StaffHeader";
import img1 from "../assets/images/images (2).jpg";
import img2 from "../assets/images/istockphoto-1371934584-612x612.jpg";
import img3 from "../assets/images/istockphoto-1413766112-612x612.jpg";
import img4 from "../assets/images/confident-smiling-middle-aged-business-600nw-2451544833.webp";

const staff = [
  {
    name: "Michael Dean",
    role: "Chef Master",
    image:img1,
  },
  {
    name: "Arnold Taylor",
    role: "Room Cleaner",
    image: img2,
  },
  {
    name: "Michael Dean",
    role: "Assistant Chef",
    image: img3,
  },
  {
    name: "Michael Dean",
    role: "Supervisor",
    image:img4,
  },
];

const StaffSection = () => {
  return (
    <section className="relative py-16 bg-[#208F6B]">
      <div className="absolute bottom-0 left-0 w-full h-[24%] bg-white"></div>

      <StaffHeader />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
        {staff.map((person, idx) => (
          <StaffCard
            key={idx}
            name={person.name}
            role={person.role}
            image={person.image}
          />
        ))}
      </div>
    </section>
  );
};

export default StaffSection;
