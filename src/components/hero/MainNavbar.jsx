import { FaSearch } from "react-icons/fa";
import { HiMenuAlt3 } from "react-icons/hi";
import { FaChevronDown } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import logo from "../../assets/images/logo.png";

const MainNavbar = () => {
  return (
    <nav className="flex justify-between items-center w-full backdrop-blur-md ">
  
      <div className="flex items-center bg-white px-6 md:px-10 py-3 relative z-10 clip-slant">
        <img src={logo} alt="Logo" className="h-8 mr-2" />
        <h1 className="text-xl font-bold text-gray-800">Fixyland</h1>
      </div>
      
      <ul className="hidden lg:flex items-center gap-5 text-white font-medium">
        <li className="flex items-center gap-1 cursor-pointer hover:text-yellow-500">
          Home <FaChevronDown size={12} />
        </li>
        <li className="flex items-center gap-1 cursor-pointer hover:text-yellow-500">
          Pages <FaChevronDown size={12} />
        </li>
        <li className="flex items-center gap-1 cursor-pointer hover:text-yellow-500">
          Rooms & Suites <FaChevronDown size={12} />
        </li>
        <li className="flex items-center gap-1 cursor-pointer hover:text-yellow-500">
          Services <FaChevronDown size={12} />
        </li>
        <li className="flex items-center gap-1 cursor-pointer hover:text-yellow-500">
          Blog <FaChevronDown size={12} />
        </li>
        <li className="flex items-center gap-1 cursor-pointer hover:text-yellow-500">
          Contact
        </li>
      </ul>

      <div className="flex items-center gap-3 mt-1 mr-6">
        <button className="md:flex items-center justify-center hidden w-10 h-10 rounded-full bg-gray-500/30 text-white backdrop-blur-md shadow hover:bg-yellow-400 hover:text-white hover:cursor-pointer transition">
          <FaSearch size={15} />
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-500/30 text-white backdrop-blur-md shadow hover:bg-yellow-400 hover:cursor-pointer hover:text-white transition">
          <HiMenuAlt3 size={15} />
        </button>
        <button className="flex items-center gap-2 bg-[#E6C466] border-none outline-none px-4 py-2 rounded-md font-semibold hover:cursor-pointer transition">
          Book Your Stay <FiArrowUpRight size={18} />
        </button>
      </div>
    </nav>
  );
};

export default MainNavbar;
