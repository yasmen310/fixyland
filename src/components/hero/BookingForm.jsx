import { FiArrowUpRight } from "react-icons/fi";
import { FaRegCalendarAlt } from "react-icons/fa";

const BookingForm = () => {
  return (
    <div className="bg-[#469E82] rounded-l-lg p-6 grid grid-cols-2 md:grid-cols-7 gap-4">
      <div className="flex flex-col">
        <label className="text-white text-sm mb-1">Check In</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Select Date.."
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => (e.target.type = "text")}
            className="w-full bg-white text-gray-600 placeholder-gray-400 p-3 pr-10 rounded-md border border-gray-200 shadow-sm focus:outline-none"
          />
          <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>
      </div>
      <div className="flex flex-col">
        <label className="text-white text-sm mb-1">Check Out</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Select Date.."
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => (e.target.type = "text")}
            className="w-full bg-white text-gray-600 placeholder-gray-400 p-3 pr-10 rounded-md border border-gray-200 shadow-sm focus:outline-none"
          />
          <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>
      </div>
      <div className="flex flex-col">
        <label className="text-white text-sm mb-1">Room</label>
        <select className="bg-white border-none outline-none p-3 rounded-md shadow-sm text-gray-400">
          <option>Room 1</option>
        </select>
      </div>
      <div className="flex flex-col">
        <label className="text-white text-sm mb-1">Adults</label>
        <select className="bg-white border-none outline-none p-3 rounded-md shadow-sm text-gray-400">
          <option>Adults</option>
        </select>
      </div>
      <div className="flex flex-col">
        <label className="text-white text-sm mb-1">Children</label>
        <select className="bg-white border-none outline-none p-3 rounded-md shadow-sm text-gray-400">
          <option>Children</option>
        </select>
      </div>
      <div className="flex items-end">
        <button className="flex items-center gap-2 bg-[#E6C466] border-none outline-none px-4 py-3 rounded-md font-semibold hover:bg-[#d4b45a] transition">
          Check Now <FiArrowUpRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default BookingForm;
