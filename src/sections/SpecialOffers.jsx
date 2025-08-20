import React from "react";
import img1 from "../assets/images/HotelBooking.jpg";
import img2 from "../assets/images/ResortBooking.jpg";
import OfferCard from "../components/SpecialOffers/OfferCard";
import SectionHeader from "../components/SpecialOffers/SectionHeader";

const SpecialOffers = () => {
  return (
    <section className="bg-[#f0f7f5] py-16 px-6">
      <SectionHeader
        tag="SPECIAL OFFERS"
        title={
          <>
            Special Discount for Hotel & <br /> Resort Booking
          </>
        }
      />

      <div className="flex flex-col md:flex-row gap-6 justify-center max-w-6xl mx-auto">
        <OfferCard
          image={img1}
          discount="30%"
          title="Get 30% Off on Hotel Booking"
        />
        <OfferCard
          image={img2}
          discount="35%"
          title="Get 35% Off on Resort Booking"
        />
      </div>
    </section>
  );
};

export default SpecialOffers;
