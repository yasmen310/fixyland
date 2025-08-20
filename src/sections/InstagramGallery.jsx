import React from "react";
import { FaInstagram } from "react-icons/fa";
import img1 from "../assets/images/bed1.webp";
import img2 from "../assets/images/bed2.jpg";
import img3 from "../assets/images/bed3.jpg";
import img4 from "../assets/images/bed4.jpg";
import img5 from "../assets/images/bed5.jpg";

const images = [img1, img2, img3, img4, img5];

const InstagramGallery = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-0">
      {images.map((src, index) => (
        <div key={index} className="relative group overflow-hidden hover:cursor-pointer">
          <img
            src={src}
            alt={`Gallery ${index}`}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-white/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <FaInstagram className="text-[#299371] text-3xl mb-2" />
            <p className="text-[#299371] font-semibold">Follow Our Instagram</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InstagramGallery;
