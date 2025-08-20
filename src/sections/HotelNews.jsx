import hotel1 from "../assets/images/Guests-Offers.webp";
import hotel2 from "../assets/images/Hotel-Rooms .webp";
import hotel3 from "../assets/images/Beach-Hotel.jpg";
import SectionHeading from "../components/HotelNews/SectionHeading";
import NewsCard from "../components/HotelNews/NewsCard";

const newsData = [
  {
    id: 1,
    tag: "Hotel",
    title: "Most Expensive Hotel Rooms In New York",
    desc: "Perspiciatis omnis iste voluptate accusantium doloremque laudantium, totam aperiam.",
    date: "January 16, 2024",
    author: "Admin",
    img: hotel2,
  },
  {
    id: 2,
    tag: "Room",
    title: "Our New Miami Beach Hotel Is Open",
    desc: "Perspiciatis omnis iste voluptate accusantium doloremque laudantium, totam aperiam.",
    date: "January 16, 2024",
    author: "Admin",
    img: hotel3,
  },
  {
    id: 3,
    tag: "Resort",
    title: "Guests Offers Exclusive Facilities To Services",
    desc: "Perspiciatis omnis iste voluptate accusantium doloremque laudantium, totam aperiam.",
    date: "January 16, 2024",
    author: "Admin",
    img: hotel1,
  },
];

export default function HotelNews() {
  return (
    <section className="w-full bg-[#E9F0EC] py-16 px-6 md:px-12 lg:px-20">
      <SectionHeading
        badge="HOTEL NEWS"
        title="Get More Update For Flxyland"
      />

      <div className="max-w-6xl grid gap-8 justify-items-center-safe lg:ps-5 md:grid-cols-2 lg:grid-cols-3">
        {newsData.map((item) => (
          <NewsCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}
