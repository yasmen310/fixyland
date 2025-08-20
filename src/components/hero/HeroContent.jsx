import { FiArrowUpRight } from "react-icons/fi";

const HeroContent = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl text-white  md:text-6xl font-bold leading-tight">
        Book With Best <p className="text-[#E6C466]">Luxury Hotel</p>
      </h1>
      <p className="mt-4 text-lg md:text-xl text-gray-200">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed sit amet
        mauris nunc. Duis egestas et ante sed tincidunt.
      </p>
      <div className="mt-6 flex gap-4 justify-center ">
        <button className="flex items-center gap-2 bg-[#E6C466] border-none outline-none px-6 py-4 rounded-sm font-semibold hover:cursor-pointer transition">
          Explore More <FiArrowUpRight size={18} />
        </button>
        <button className="flex items-center gap-2 bg-white/90 border-none outline-none px-6 py-4 rounded-sm font-semibold hover:cursor-pointer transition">
          Our Services <FiArrowUpRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default HeroContent;
