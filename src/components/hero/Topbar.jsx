import { FaPhoneAlt, FaEnvelope, FaFacebookF, FaInstagram, FaBehance } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Topbar = () => {
  return (
    <div className="bg-[#1F8F6A] text-white text-xs md:text-sm flex flex-col md:flex-row md:justify-between md:items-center gap-2 px-4 md:px-10 py-2 md:py-4">
      
    
      <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-center md:text-left">
        <span className="text-yellow-400">•</span>
        <span className="whitespace-nowrap">7653 Selsin Park, 115 Devon ln, USA</span>

        <span className="hidden sm:inline text-yellow-400">•</span>

        <span className="flex items-center gap-1 whitespace-nowrap">
          <FaEnvelope className="text-xs" /> info@domain.com
        </span>

        <span className="hidden sm:inline text-yellow-400">•</span>

        <span className="flex items-center gap-1 whitespace-nowrap">
          <FaPhoneAlt className="text-xs" /> +1 987 654 3210
        </span>
      </div>

      <div className="flex items-center justify-center md:justify-end gap-3">
        <a
          href="#"
          className="flex items-center justify-center w-4 h-4 rounded-full bg-white text-[#1B7340] hover:bg-yellow-400 hover:text-white transition"
        >
          <FaFacebookF size={10} />
        </a>
        <a href="#" className="hover:text-yellow-400">
          <FaXTwitter size={14} />
        </a>
        <a href="#" className="hover:text-yellow-400">
          <FaInstagram size={14} />
        </a>
        <a href="#" className="hover:text-yellow-400">
          <FaBehance size={14} />
        </a>
      </div>
    </div>
  );
};

export default Topbar;
