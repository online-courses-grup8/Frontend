"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { getAssetPath } from "@/lib/assets";
import { TeacherCardProps } from "@/types/teacher/TeacherCardProps";
import TeacherCard from "@/components/ui/teacher/TeacherCard";

interface TeacherSliderProps {
  teachers: TeacherCardProps[];
}

const TeacherSlider: React.FC<TeacherSliderProps> = ({ teachers }) => {
  if (!teachers || teachers.length === 0) return null;

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Header Section with Custom Navigation */}
        <div className="flex flex-wrap xs:flex-col xs:text-center justify-between items-end xs:items-center gap-y-[15px] pb-[26px] border-b border-[#002147]/15 mb-[46px] md:mb-[30px]">
          <div>
            <h6 className="ed-section-sub-title">Our Expert</h6>
            <h2 className="ed-section-title">Other Teachers</h2>
          </div>

          <div className="ed-teachers-slider-nav flex gap-[15px] *:w-[40px] *:h-[40px] *:rounded-full *:border *:border-[#808080]/20 *:text-black *:text-[20px]">
            {/* These classes (prev-teacher, next-teacher) are linked to Swiper below */}
            <button className="prev-teacher hover:bg-edpurple hover:border-edpurple hover:text-white transition-all">
              <i className="fa-solid fa-angle-left"></i>
            </button>
            <button className="next-teacher hover:bg-edpurple hover:border-edpurple hover:text-white transition-all">
              <i className="fa-solid fa-angle-right"></i>
            </button>
          </div>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{
            prevEl: ".prev-teacher",
            nextEl: ".next-teacher",
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="ed-teachers-slider"
        >
          {/* Replace with your map loop */}
          {teachers.map((teacher, index) => (
            <SwiperSlide key={index}>
              <TeacherCard {...teacher} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TeacherSlider;
