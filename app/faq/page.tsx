"use client";

import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
import AccordionItem from "@/components/common/FAQ/FaqSingleQuestionCard";
import FaqSkeleton from "@/components/common/FAQ/FaqSkeleton";
import { useFaq } from "@/hooks/useFaq";

export default function FAQPage() {
  const { faqs, loading, faqImg } = useFaq(0);
  return (
    <>
      <Breadcrumb Label="FAQ" />
      <section className="ed-faq py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          {/* faq section */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-x-[70px] xl:gap-x-[50px] lg:gap-x-[30px] gap-y-[40px]">
            <div className="relative min-h-[400px]">
              <Image
                src={faqImg}
                alt="Frequently Asked Questions"
                fill
                className="rounded-[8px] object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            <div>
              {/* heading */}
              <div className="mb-[22px]">
                <h6 className="ed-section-sub-title">Ask Questions</h6>
                <h2 className="ed-section-title">Frequently Asked Questions</h2>
              </div>

              <div className="ed-accordion space-y-[16px]">
                {loading ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <FaqSkeleton key={index} />
                  ))
                ) : faqs.length > 0 ? (
                  faqs.map((faq) => (
                    <AccordionItem
                      key={faq.id}
                      question={faq.question}
                      answer={faq.answer}
                    />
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
      </section>
    </>
  );
}
