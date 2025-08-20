import { FaUserFriends, FaBed, FaBath } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

export default function RoomCard({ room }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md">
      <div className="relative group w-full h-72">
        <img
          src={room.img}
          alt={room.title}
          className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:rotate-2 hover:cursor-pointer"
        />
        <span className="absolute top-3 left-3 bg-[#26916E] text-white px-3 py-1 text-xs rounded-md">
          {room.price} / Night
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{room.title}</h3>
        <div className="flex items-center text-sm text-gray-600 space-x-4 mb-2">
          <div className="flex gap-4 text-gray-600 text-sm mt-2">
            <span className="flex items-center gap-1">
              <FaUserFriends className="text-[#1F8F6A]" />
              {room.guests} Guests
            </span>
            <span className="flex items-center gap-1">
              <FaBed className="text-[#1F8F6A]" /> {room.beds} Beds
            </span>
            <span className="flex items-center gap-1">
              <FaBath className="text-[#1F8F6A]" /> {room.baths} Bath
            </span>
          </div>
        </div>
        <p className="text-gray-500 text-sm mb-3">
          There are many variations of passages of Lorem Ipsum available...
        </p>
        <a
          href="#"
          className="text-[#67B199] font-medium text-sm flex items-center"
        >
          Read More <FiArrowUpRight size={15} className="ms-1" />
        </a>

        <div className="w-21 h-[1px] bg-[#67B199]"></div>
      </div>
    </div>
  );
}
