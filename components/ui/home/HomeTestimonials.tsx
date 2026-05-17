"use client";

import { getAssetPath } from "@/lib/assets";
import Image from "next/image";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const testimonials = [
  {
    id: 1,
    name: "Esther Howard",
    role: "Nursing Assistant",
    text: "Donec ac lacus placerata dolor duis consequat placerat sit amet a elit. In volutpat, lacus in egestas finibus nisi orci tincidunt risus, a dapibus",
    image: "user-2.png",
  },
  {
    id: 2,
    name: "Esther Howard",
    role: "Nursing Assistant",
    text: "Donec ac lacus placerata dolor duis consequat placerat sit amet a elit. In volutpat, lacus in egestas finibus nisi orci tincidunt risus, a dapibus",
    image: "user-2.png",
  },
  {
    id: 3,
    name: "Esther Howard",
    role: "Nursing Assistant",
    text: "Donec ac lacus placerata dolor duis consequat placerat sit amet a elit. In volutpat, lacus in egestas finibus nisi orci tincidunt risus, a dapibus",
    image: "user-2.png",
  },
];

const HomeTestimonials = () => {
  return (
    <section className="py-[120px] xl:py-[80px] md:py-[60px] relative z-[1] overflow-hidden">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
        <div className="flex md:flex-col gap-[30px]">
          {/* heading */}
          <div className="max-w-[370px] md:max-w-full shrink-0">
            <h6 className="ed-section-sub-title before:content-['']">
              Testimonials
            </h6>
            <h2 className="ed-section-title mb-[36px] md:mb-[26px]">
              What Students Say About Us
            </h2>
            {/* slider nav */}
            <div className="ed-2-testimonial-slider-nav flex gap-[15px] *:w-[40px] *:h-[40px] *:rounded-full *:border *:border-[#808080]/20 *:text-edpurple *:text-[18px] *:flex *:items-center *:justify-center">
              <button className="prev hover:bg-edpurple hover:border-edpurple hover:text-white transition-colors">
                <i className="fa-solid fa-angle-left"></i>
              </button>
              <button className="next hover:bg-edpurple hover:border-edpurple hover:text-white transition-colors">
                <i className="fa-solid fa-angle-right"></i>
              </button>
            </div>
          </div>

          {/* slider container */}
          <div className="grow overflow-hidden">
            <Swiper
              modules={[Navigation]}
              navigation={{
                nextEl: ".ed-2-testimonial-slider-nav .next",
                prevEl: ".ed-2-testimonial-slider-nav .prev",
              }}
              spaceBetween={30}
              slidesPerView={"auto"}
              className="ed-2-testimonial-slider"
            >
              {testimonials.map((testimony) => (
                <SwiperSlide
                  key={testimony.id}
                  className="!w-[570px] lg:!w-[540px] xs:!w-full"
                >
                  <div className="et-testimony bg-white p-[30px] xxs:p-[20px] border border-[#d9d9d9] rounded-[20px]">
                    {/* single testimony heading */}
                    <div className="et-testimony__heading flex xxs:flex-col items-center gap-[22px] mb-[42px] xxs:mb-[22px]">
                      <Image
                        src={getAssetPath("img", testimony.image)}
                        alt="reviewer image"
                        width={70}
                        height={70}
                        className="w-[70px] aspect-square rounded-full shrink-0 object-cover"
                      />

                      <div className="flex items-center justify-between grow xxs:w-full">
                        <div className="left">
                          <h5 className="text-edblue font-semibold text-[20px] mb-[1px]">
                            {testimony.name}
                          </h5>
                          <h6 className="text-[16px] text-edpurple font-normal">
                            {testimony.role}
                          </h6>
                        </div>

                        <div className="right">
                          <Image
                            src={getAssetPath("img", "icon/quotation.svg")}
                            alt="quotation mark"
                            width={30}
                            height={30}
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-[#445375] font-normal mb-[21px]">
                      {testimony.text}
                    </p>

                    {/* rating stars */}
                    <div className="inline-flex items-center gap-[6px] border border-edyellow rounded-full px-[10px] h-[40px]">
                      <Image
                        src={getAssetPath("img", "icon/star.svg")}
                        alt="star"
                        width={16}
                        height={16}
                      />
                      <Image
                        src={getAssetPath("img", "icon/star.svg")}
                        alt="star"
                        width={16}
                        height={16}
                      />
                      <Image
                        src={getAssetPath("img", "icon/star.svg")}
                        alt="star"
                        width={16}
                        height={16}
                      />
                      <Image
                        src={getAssetPath("img", "icon/star.svg")}
                        alt="star"
                        width={16}
                        height={16}
                      />
                      <Image
                        src={getAssetPath("img", "icon/star.svg")}
                        alt="star"
                        width={16}
                        height={16}
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      {/* vector */}
      <Image
        src={getAssetPath("img", "testimonial-2-vector.svg")}
        alt="vector"
        width={100}
        height={100}
        className="absolute -z-[1] pointer-events-none left-[44px] bottom-[60px]"
      />
    </section>
  );
};

export default HomeTestimonials;
