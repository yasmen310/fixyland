import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaBehance,
  FaXTwitter,
} from "react-icons/fa6";
import { FaPaperPlane } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#111] text-gray-300 py-12 px-30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            Fixyland
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            Nam libero tempore cum soluta nobis eligendi optio cumque nihil
            impedit quo minus maxime placeat facere
          </p>

          <div className="flex gap-3 mt-5">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center bg-[#222] rounded-md hover:bg-gray-600 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center bg-[#222] rounded-md hover:bg-gray-600 transition"
            >
              <FaXTwitter />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center bg-[#222] rounded-md hover:bg-gray-600 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center bg-[#222] rounded-md hover:bg-gray-600 transition"
            >
              <FaBehance />
            </a>
          </div>
        </div>

        <div className="md:ms-17">
          <h3 className="text-lg font-bold text-white mb-4">EXPLORE</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                About Hotel
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Pricing
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Hotel Staff
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Latest News
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white mb-4">CONTACT</h3>
          <p className="text-sm leading-relaxed">
            7631 Sabina Park, 115 Devon Isle,
            <br />
            Louisiana, USA
          </p>
          <p className="mt-3 text-sm">(+1) 987 654 3210</p>
          <p className="mt-1 text-sm">info@domain.com</p>
        </div>

        <div className="bg-[#1a1a1a] w-full p-6 rounded-xl shadow-lg flex flex-col">
          <h3 className="text-lg font-bold text-white mb-5">NEWSLETTER</h3>

          <div className="flex items-center border-b border-white">
            <input
              type="email"
              placeholder="Ex. info@domain.com"
              className="w-full bg-transparent outline-none py-2 px-1 text-sm placeholder-gray-400"
            />
            <button
              type="submit"
              className="text-gray-300 hover:text-white transition"
            >
              <FaPaperPlane size={12} />
            </button>
          </div>

          <label className="flex items-center gap-2 text-xs text-gray-400 mt-3">
            <FaCheckCircle className="text-whitee text-lg" />I agree to all
            terms and policies
          </label>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
        <p>© Copyright 2025 Fixyland. All Rights Reserved.</p>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a href="#" className="hover:text-white transition">
            Terms and Conditions
          </a>
          <a href="#" className="hover:text-white transition">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
