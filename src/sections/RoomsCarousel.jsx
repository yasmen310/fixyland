import img1 from "../assets/images/download (1).jpg";
import img2 from "../assets/images/download.jpg";
import img3 from "../assets/images/images (1).jpg";
import img4 from "../assets/images/images.jpg";

import RoomsHeader from "../components/Rooms/RoomsHeader";
import RoomsSwiper from "../components/Rooms/RoomsSwiper";

const rooms = [
  { id: 1, title: "Family Rooms", img: img1, price: "$600", guests: 2, beds: 2, baths: 1 },
  { id: 2, title: "Single Rooms", img: img2, price: "$750", guests: 2, beds: 2, baths: 1 },
  { id: 3, title: "Deluxe Rooms", img: img3, price: "$800", guests: 2, beds: 2, baths: 1 },
  { id: 4, title: "Luxury Rooms", img: img4, price: "$850", guests: 3, beds: 2, baths: 2 },
];

export default function RoomsCarousel() {
  return (
    <section className="bg-[#E9F0EC] py-10">
      <RoomsHeader />
      <div className="w-6xl pr-4 ml-auto">
        <RoomsSwiper rooms={rooms} />
      </div>
    </section>
  );
}
