"use client";
import FooterColumn from "@/components/ui/footer/FooterColumn";
import SocialShare from "@/components/ui/SocialShare";
import {
  CONTACT_INFO,
  MAIN_NAVIGATION,
  QUICK_LINKS,
  SOCIAL_LINKS,
} from "@/constants/footer/FooterData";
import { getAssetPath } from "@/lib/assets";

const Footer = () => {
  const linkStyle =
    "flex items-center gap-[10px] opacity-80 hover:opacity-100 hover:text-edyellow transition-all";

  // Common styling for the column headers
  const headerStyle =
    "font-semibold text-[18px] pb-[15px] mb-[30px] relative before:absolute before:bottom-0 before:left-0 before:h-[1.5px] before:w-[20px] before:bg-edyellow after:absolute after:bottom-0 after:left-[30px] after:h-[1.5px] after:w-[63px] after:bg-white";

  const footerAboutImg = getAssetPath("img", "logo-light.png");
  const submitIconSvg = getAssetPath("icon", "submit-icon.svg");
  return (
    <footer className="bg-edblue relative z-[1] before:absolute before:inset-0 before:-z-[1] before:bg-[url('https://bsonlinecourse.blob.core.windows.net/media/assets/img/footer-bg.jpg')] before:opacity-[7%] before:bg-no-repeat before:bg-cover before:bg-center text-white">
      <div className="max-w-[1320px] mx-auto px-6 xxxl:px-10 xxl:px-12 xl:px-16 md:px-4 ">
        <div className="flex flex-wrap justify-between gap-[35px] pt-[100px] pb-[58px] border-b border-white/20">
          {/* Footer About */}
          <div className="max-w-[370px] w-full xxs:max-w-full">
            <a href="/" className="inline-block mb-[23px]">
              <img src={footerAboutImg} alt="logo" />
            </a>
            <p className="text-[#D9D9D9] mb-[19px]">
              Nullam interdum libero vitae pretium aliquam donec nibh purus
              laoreet in ullamcorper vel malesuada sit amet enim.
            </p>

            <ul className="space-y-[17px]">
              {CONTACT_INFO.map((item, index) => (
                <li key={index} className="flex items-center gap-[8px]">
                  <span className="icon">
                    <img src={getAssetPath("icon", item.icon)} alt="icon" />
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
          <FooterColumn title="Quick Links" links={QUICK_LINKS} />

          {/* Main Navigation Column */}
          <FooterColumn title="Main Navigation" links={MAIN_NAVIGATION} />

          {/* Newsletter Column */}
          <div className="max-w-[300px] w-full">
            <h6 className={headerStyle}>Newsletter</h6>
            <div>
              <p className="text-[#d9d9d9]/80 mb-[21px]">
                Sign up to seargin weekly newsletter to get the latest updates.
              </p>

              <form
                className="border border-white/20 rounded-full flex h-[56px] p-[4px]"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email Address"
                  className="text-[14px] bg-transparent w-full rounded-full focus:outline-none px-[20px]"
                />
                <button className="bg-edyellow rounded-full aspect-square flex items-center justify-center hover:bg-edpurple transition-colors">
                  <img src={submitIconSvg} alt="icon" />
                </button>
              </form>

              {/* Social Links Mapping */}
              <SocialShare
                labelFont="text-[#d9d9d9]"
                label="Follow on"
                data={SOCIAL_LINKS}
                hoverColour="text-edyellow"
                className="gap-[28px] mt-[22px]"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-[15px] pt-[20px] pb-[50px] text-[#d9d9d9]">
          <p>&copy; All Copyright 2024 by Edutics</p>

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
