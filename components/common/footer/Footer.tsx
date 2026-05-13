"use client";
import React from "react";
import FooterColumn from "@/components/ui/footer/FooterColumn";
import SocialShare from "@/components/ui/SocialShare";
import {
  CONTACT_INFO,
  MAIN_NAVIGATION,
  QUICK_LINKS,
  SOCIAL_LINKS,
  FOOTER_CONTENT,
  FOOTER_STYLES,
  FOOTER_CONTACT_ICONS_SRC,
  FOOTER_IMG_SRC,
  FOOTER_SUBMIT_ICON_SRC,
} from "@/constants/footer/FooterData";
import { useNewsNotification } from "@/hooks/useNewsNotification";
const Footer = () => {
  const { handleSubscribe } = useNewsNotification();

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    handleSubscribe(email);
    e.currentTarget.reset();
  };

  return (
    <footer className="bg-edblue relative z-[1] before:absolute before:inset-0 before:-z-[1] before:bg-[url('https://bsonlinecourse.blob.core.windows.net/media/assets/img/footer-bg.jpg')] before:opacity-[7%] before:bg-no-repeat before:bg-cover before:bg-center text-white">
      <div className="max-w-[1320px] mx-auto px-6 xxxl:px-10 xxl:px-12 xl:px-16 md:px-4 ">
        <div className="flex flex-wrap justify-between gap-[35px] pt-[100px] pb-[58px] border-b border-white/20">
          {/* Footer About */}
          <div className="max-w-[370px] w-full xxs:max-w-full">
            <a href="/" className="inline-block mb-[23px]">
              <img src={FOOTER_IMG_SRC} alt="logo" />
            </a>
            <p className="text-[#D9D9D9] mb-[19px]">
              {FOOTER_CONTENT.aboutText}
            </p>

            <ul className="space-y-[17px]">
              {CONTACT_INFO.map((item, index) => (
                <li key={index} className="flex items-center gap-[8px]">
                  <span className="icon">
                    <img src={FOOTER_CONTACT_ICONS_SRC[index]} alt="icon" />
                  </span>
                  <a
                    href={item.href}
                    className="hover:text-edyellow transition-colors"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <FooterColumn title={FOOTER_CONTENT.quickLinksTitle} links={QUICK_LINKS} />

          {/* Main Navigation Column */}
          <FooterColumn title={FOOTER_CONTENT.mainNavTitle} links={MAIN_NAVIGATION} />

          {/* Newsletter Column */}
          <div className="max-w-[300px] w-full">
            <h6 className={FOOTER_STYLES.headerStyle}>{FOOTER_CONTENT.newsletterTitle}</h6>
            <div>
              <p className="text-[#d9d9d9]/80 mb-[21px]">
                {FOOTER_CONTENT.newsletterDescription}
              </p>

              <form
                className="border border-white/20 rounded-full flex h-[56px] p-[4px]"
                onSubmit={onSubmit}
                noValidate
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email Address"
                  className="text-[14px] bg-transparent w-full rounded-full focus:outline-none px-[20px]"
                />
                <button className="bg-edyellow rounded-full aspect-square flex items-center justify-center hover:bg-edpurple transition-colors">
                  <img src={FOOTER_SUBMIT_ICON_SRC} alt="icon" />
                </button>
              </form>

              {/* Social Links Mapping */}
              <SocialShare
                labelFont="text-[#d9d9d9]"
                label={FOOTER_CONTENT.socialLabel}
                data={SOCIAL_LINKS}
                hoverColour="text-edyellow"
                className="gap-[28px] mt-[22px]"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-[15px] pt-[20px] pb-[50px] text-[#d9d9d9]">
          <p>&copy; {FOOTER_CONTENT.copyright}</p>

          <div className="flex flex-wrap gap-[40px] xxs:gap-[15px]">
            <a href="#" className="hover:text-edyellow">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-edyellow">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
