import { Calendar, User, ArrowUpRight } from "lucide-react";

export default function NewsCard({ tag, title, desc, date, author, img }) {
  return (
    <div className="group bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:cursor-pointer">
      <div className="relative overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
        <span className="absolute top-4 left-4 bg-emerald-600 text-white px-3 py-1 rounded-md text-sm font-semibold z-10">
          {tag}
        </span>
      </div>

      <div className="p-6 relative z-10">
    
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-emerald-600" />
            <span>{date}</span>
          </div>
          <span className="mx-2 text-md font-medium">—</span>
          <div className="flex items-center gap-2">
            <User size={16} className="text-emerald-600" />
            <span>{author}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors duration-300">
          {title}
        </h3>

        <p className="text-gray-500 text-sm mb-6">{desc}</p>
        
        <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-md font-medium transition-all duration-300 group-hover:bg-emerald-700 group-hover:gap-3">
          Read More <ArrowUpRight size={16} />
        </button>
      </div>
    </div>
  );
}
