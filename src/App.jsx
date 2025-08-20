import About from "./sections/About";
import Hero from "./sections/Hero";
import MarqueeBanner from "./helper/Marquee";
import RoomsCarousel from "./sections/RoomsCarousel";
import HotelServices from "./sections/HotelServices";
import VideoThumbnail from "./sections/VideoThumbnail";
import FoodDrinkSection from "./sections/FoodDrinkSection";
import SpecialOffers from "./sections/SpecialOffers";
import Testimonial from "./sections/Testimonial";
import HotelNews from "./sections/HotelNews";
import FloatingIcons from "./sections/FloatingIcons";
import Footer from "./sections/Footer";
import StaffSection from "./sections/StaffSection";
import InstagramGallery from "./sections/InstagramGallery";

export default function App() {
  return (
    <div className="scroll-hidden overflow-y-scroll h-screen bg-[#E9F0EC]">
      <Hero />
      <About />
      <MarqueeBanner />
      <RoomsCarousel />
      <HotelServices />
      <VideoThumbnail />
      <FoodDrinkSection />
      <SpecialOffers />
      <Testimonial />
      <StaffSection />
      <FloatingIcons />
      <HotelNews />
      <InstagramGallery/>
      <Footer />
    </div>
  );
}
