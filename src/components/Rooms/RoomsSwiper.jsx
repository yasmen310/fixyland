import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import RoomCard from "./RoomCard";

export default function RoomsSwiper({ rooms }) {
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={20}
      loop={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      slidesPerView={3}
      centeredSlides={false}
      className="flex justify-end"
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
    >
      {rooms.map((room) => (
        <SwiperSlide key={room.id}>
          <RoomCard room={room} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
