import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ContactInfoItem from "@/components/ui/contact/ContactInfoItem";
import FeedbackForm from "@/components/ui/Form";
import { CONTACT_INFO_ITEMS } from "@/constants/contact/ContactData";
import { getAssetPath } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Edutics support and administration team.",
};


export default function ContactSection() {
  return (
    <>
      <Breadcrumb Label="Contact us" />
      <section className="py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="container mx-auto max-w-[1200px] px-[12px] xl:max-w-full">
          <div className="grid grid-cols-2 md:grid-cols-1 gap-[60px] xl:gap-[40px] items-center">
            {/* left side contact infos */}
            <div className="rounded-[16px] overflow-hidden">
              <div className="bg-edpurple p-[40px] sm:p-[30px] xxs:p-[20px] space-y-[24px] text-[16px]">
                <div className="rounded-[16px] overflow-hidden">
                  {CONTACT_INFO_ITEMS.map((item, index) => (
                    <ContactInfoItem
                      key={index}
                      iconSrc={item.iconSrc}
                      label={item.label}
                      value={item.value}
                      href={item.href}
                    />
                  ))}
                </div>
              </div>

              {/* video cover */}
              <div className="relative">
                <Image
                  src={getAssetPath("img", "contact-video-cover.jpg")}
                  alt="video cover"
                  className="w-full brightness-[80%]"
                  width={600}
                  height={400}
                  style={{ objectFit: "cover" }}
                />
                <Link
                  href="https://youtu.be/5ppDzM8m9lI?si=zml3HbV176DBsZlg"
                  data-fslightbox
                  className="video-btn-shadow w-[58px] aspect-square rounded-full bg-white text-[18px] text-edpurple flex items-center justify-center absolute top-[50%] left-[50%] -translate-y-[50%] -translate-x-[50%]"
                >
                  <i className="fa-solid fa-play"></i>
                </Link>
              </div>
            </div>

            {/* right side contact form */}
            <div>
              <h2 className="text-[40px] md:text-[35px] sm:text-[30px] xxs:text-[28px] font-semibold text-edblue mb-[7px]">
                Ready to Get Started?
              </h2>
              <p className="text-edgray font-normal text-[16px] mb-[38px]">
                Nullam varius, erat quis iaculis dictum, eros urna varius eros,
                ut blandit felis odio in turpis. Quisque rhoncus, eros in auctor
                ultrices,
              </p>

              <FeedbackForm
                showStars={false}
                buttonText="Send Message"
                className=""
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
