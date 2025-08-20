import Navbar from "../components/hero/Navbar";
import HeroContent from "../components/hero/HeroContent";
import BookingForm from "../components/hero/BookingForm";
import heroImage from "../assets/images/hero.jpg";

const Hero = () => {
  return (
    <section
      className="relative w-full h-screen bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${heroImage})`,
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <Navbar />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <HeroContent />
      </div>

      <div className="relative">
        <div className="w-full max-w-6xl absolute bottom-[-10rem] md:bottom-[-3rem] md:right-0">
          <BookingForm />
        </div>
      </div>
    </section>
  );
};

export default Hero;
