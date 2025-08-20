import { CheckCircle2 } from "lucide-react";
import hotelLobby from "../assets/images/Slice 2.png";
import ceofounter from "../assets/images/ceoFounder.jpg";

const About = () => {
  return (
    <section className="mt-40 py-10 px-4 md:py-16 md:px-16 md:m-11">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2  [@media(max-width:870px)]:grid-cols-1 gap-10 md:gap-16 items-center">
        <div className="relative flex justify-center md:justify-start">
          <img
            src={hotelLobby}
            alt="Hotel Lobby"
            className="rounded-lg w-full max-w-[500px] h-auto object-cover"
          />
        </div>

        <div>
          <span className="bg-[#FFFFFF] text-[#5BA78E] px-4 py-1 rounded-sm text-xs md:text-sm font-medium">
            ABOUT FIXYLAND
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-4 mb-6 leading-snug">
            World Class Luxury Hotel and <br /> Resort Near City
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form, by injected
            humour, or randomised words which don’t look even.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {[
              "24-Hours Emergency Service",
              "Comfortable Atmosphere",
              "Something by accident",
              "It is a Long Established fact",
              "Flexible and Cost-Effective",
              "Get Free Consultation Anytime",
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2
                  className="text-[#2E7A60] bg-[#AED0C5] rounded-full flex-shrink-0"
                  size={20}
                />
                <span className="text-gray-700 text-sm md:text-base">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <img
              src={ceofounter}
              alt="Founder"
              className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
            />
            <div>
              <h4 className="font-semibold text-gray-900 text-sm md:text-base">
                Robert L. Robinson
              </h4>
              <p className="text-xs md:text-sm text-gray-500">CEO & Founder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
