"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const FamiliesSlider = () => {
  const images = [
    "/images/family1.jpg",
    "/images/family2.jpg",
    "/images/family3.jpg",
  ];

  return (
    <div className="mt-10 w-full">
      
      {/* Heading */}
      <h2 className="text-3xl md:text-3xl font-bold text-gray-800 text-center mb-2">
        Explore Families 2026
      </h2>

      {/* Paragraph */}
      <p className="text-gray-600 text-center text-base mb-6 max-w-3xl mx-auto">
        Our range is split into families to give cricketers the biggest variety of styles and design.<br />
        Each family has distinctive and bespoke ccharacteristics which suit individuals wants and needs.
      </p>

      {/* Slider */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}      
        slidesPerView={1}     
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500 }}
        loop={true}
      >
        {images.map((src, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-[500px] md:h-[600px] rounded-xl overflow-hidden">
              <Image
                src={src}
                alt={`Family ${i + 1}`}
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FamiliesSlider;
