"use client";

import Image from "next/image";
import { useState } from "react";
import { getAssetPath } from "@/lib/assets";
import { useFaq } from "@/hooks/useFaq";
import FaqSkeleton from "@/components/common/FAQ/FaqSkeleton";


const HomeFAQ = () => {
  const { faqs: allFaqs, loading } = useFaq(0);
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? -1 : index));
  };

  // Filter for featured FAQs, fallback to all FAQs if none are featured
  const featuredFaqs = allFaqs.filter((faq) => faq.isFeatured);
  const displayFaqs = featuredFaqs.length > 0 ? featuredFaqs : allFaqs;

  return (
    <section className="py-[120px] xl:py-[80px] md:py-[60px] relative z-[1] overflow-hidden">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
        <div className="grid grid-cols-2 md:grid-cols-1 gap-x-[60px] gap-y-[25px] items-center">
          {/* left */}
          <div className="grow shrink-0">
            <div className="relative flex items-end md:justify-center mb-[140px]">
              <Image
                src={getAssetPath("img", "faq-2-img-1.jpg")}
                alt="FAQ Image"
                width={300}
                height={300}
                className="border-[8px] border-white rounded-[8px] shrink-0 w-auto h-auto"
              />
              <Image
                src={getAssetPath("img", "faq-2-img-2.jpg")}
                alt="FAQ Image"
                width={300}
                height={300}
                className="border-[8px] border-white rounded-[8px] shrink-0 -ml-[202px] lg:-ml-[272px] -mb-[140px] w-auto h-auto"
              />

              {/* vectors */}
              <div>
                <Image
                  src={getAssetPath("img", "about-2-img-vector.svg")}
                  alt="vector"
                  width={50}
                  height={50}
                  className="absolute pointer-events-none rounded-full top-[60px] right-[110px] -z-[1]"
                />
                <Image
                  src={getAssetPath("img", "about-2-img-vector.svg")}
                  alt="vector"
                  width={50}
                  height={50}
                  className="absolute pointer-events-none rounded-full top-[100%] left-[30px] -z-[1]"
                />
                <Image
                  src={getAssetPath("img", "faq-img-vector.svg")}
                  alt="vector"
                  width={50}
                  height={50}
                  className="absolute pointer-events-none top-[52%] left-[20px] -z-[1]"
                />
                <Image
                  src={getAssetPath("img", "banner-2-img-vector-2.svg")}
                  alt="vector"
                  width={50}
                  height={50}
                  className="absolute pointer-events-none top-[30px] right-[50px]"
                />
              </div>
            </div>
          </div>

          {/* text */}
          <div>
            <h6 className="ed-section-sub-title">FAQ</h6>
            <h2 className="ed-section-title mb-[26px]">
              We Are Always Ensure Best Course For Your Learning
            </h2>

            <div className="ed-accordion space-y-[20px]">
              {loading ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <FaqSkeleton key={index} />
                ))
              ) : displayFaqs.length > 0 ? (
                displayFaqs.map((faq, index) => (
                  <div
                    key={faq.id}
                    className={`ed-single-accordion-item bg-white rounded-[6px] py-[24px] xs:py-[15px] px-[30px] xs:px-[20px] shadow-[0_4px_25px_rgba(0,0,0,0.06)] ${
                      openIndex === index ? "open" : ""
                    }`}
                  >
                    <div
                      className="ed-single-accordion-item__header flex items-center justify-between cursor-pointer"
                      onClick={() => toggleFAQ(index)}
                    >
                      <h3 className="ed-single-accordion-item__title font-semibold text-[20px] text-etBlack">
                        {faq.question}
                      </h3>
                      <span
                        className={`text-[15px] transition-transform duration-300 ${
                          openIndex === index ? "rotate-90" : ""
                        }`}
                      >
                        <i className="fa-solid fa-angles-right"></i>
                      </span>
                    </div>

                    <div
                      className={`ed-single-accordion-item__body overflow-hidden transition-all duration-300 ${
                        openIndex === index
                          ? "max-h-[500px] mt-[15px] opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="font-light text-[16px] text-etGray">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-etGray text-[16px]">
                  No FAQs available at the moment.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* vector */}
      <Image
        src={getAssetPath("img", "faq-2-vector.svg")}
        alt="vector"
        width={100}
        height={100}
        className="absolute -z-[1] pointer-events-none right-0 bottom-[255px]"
      />
    </section>
  );
};

export default HomeFAQ;
