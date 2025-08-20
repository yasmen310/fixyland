import React from "react";
import { motion } from "framer-motion";

const icons = [
  <svg
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <circle cx="48" cy="20" r="10" fill="currentColor" />
    <path d="M2 36l60-10-2 8-28 6-6 22-6-2 4-20z" fill="currentColor" />
  </svg>,
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    className="w-full h-full"
    fill="currentColor"
  >
    <path d="M30 22h4v30h-4z" fill="currentColor" />

    <path d="M32 8c-8 0-14 4-14 8h28c0-4-6-8-14-8zM20 14c-4 0-8 2-8 6h16c0-4-4-6-8-6zM44 14c4 0 8 2 8 6H36c0-4 4-6 8-6z" fill="currentColor" />

    <rect x="22" y="36" width="20" height="16" fill="currentColor" rx="2" />

    <path d="M20 36l12-10 12 10H20z" fill="currentColor" />

    <rect x="30" y="42" width="4" height="10" fill="white" />
  </svg>
  ,
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full" fill="currentColor">
    <path d="M16 40l32-10-6 16H22z" />
    <path d="M14 46c4 0 4-4 8-4s4 4 8 4 4-4 8-4 4 4 8 4" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
  ,
  <svg
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M10 52h44l-8-8H18zM20 28c0-6 6-10 12-10s12 4 12 10h-4c0-4-4-6-8-6s-8 2-8 6h-4zM28 32h4v20h-4V32zM36 32h4v20h-4V32z"
      fill="currentColor"
    />
  </svg>,
  <svg
    viewBox="0 0 64 64"
    className="w-full h-full"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8 40c4 0 4-4 8-4s4 4 8 4 4-4 8-4 4 4 8 4 4-4 8-4 4 4 8 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    />
  </svg>,
  <svg
    viewBox="0 0 64 64"
    className="w-full h-full"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M10 50c8-6 16-8 22-8s14 2 22 8H10z" fill="currentColor" />
    <circle cx="32" cy="22" r="6" fill="currentColor" />
  </svg>,
];

const FloatingIcons = () => {
  return (
    <div className="w-full flex justify-center gap-10 py-6 bg-gradient-to-b from-white to-gray-50">
      {icons.map((icon, index) => (
        <motion.div
          key={index}
          className="w-20 h-20 text-gray-400 hover:text-blue-500 cursor-pointer"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
        >
          {icon}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;
