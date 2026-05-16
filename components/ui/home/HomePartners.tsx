"use client";

import { getAssetPath } from "@/lib/assets";
import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { partners } from "@/constants/partner-constants";

const HomePartners = () => {
  return (
    <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
      <div className="my-[100px] xl:my-[70px] md:my-[50px] overflow-hidden">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={2}
          breakpoints={{
            480: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 6 },
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="ed-partners-slider"
        >
          {partners.map((partner, index) => (
            <SwiperSlide
              key={index}
              className="flex justify-center items-center"
            >
              <Image
                src={getAssetPath("img", partner)}
                alt="Partner Logo"
                width={150}
                height={50}
                className="w-auto h-auto object-contain opacity-50 hover:opacity-100 transition-opacity duration-300"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default HomePartners;
