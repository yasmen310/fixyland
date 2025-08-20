import React from "react";
import video from "../assets/images/Restaurant.mp4";

const VideoThumbnail = () => {
  return (
    <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden">
      <video
        src={video}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-80"
      />

      <div className="absolute inset-0 bg-black/40"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex items-center justify-center">
          <span className="absolute h-24 w-24 rounded-full bg-white opacity-30 animate-glow"></span>
          <button className="relative z-10 flex items-center justify-center h-16 w-16 rounded-full bg-white shadow-lg hover:scale-110 transition-transform">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-black"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoThumbnail;
