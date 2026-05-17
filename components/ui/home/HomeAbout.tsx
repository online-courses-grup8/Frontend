import { getAssetPath } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";

const HomeAbout = () => {
  return (
    <section className="ed-2-about bg-edoffwhite py-[120px] xl:py-[80px] md:py-[60px] relative z-[1] before:content-[''] before:absolute before:inset-0 before:-z-[1] before:bg-[url('https://bsonlinecourse.blob.core.windows.net/media/assets/img/about-us-bg.png')] before:opacity-[5%] before:bg-no-repeat before:bg-cover before:bg-center before:mix-blend-multiply">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
        <div className="flex md:flex-col gap-x-[75px] gap-y-[30px]">
          {/* left */}
          <div className="max-w-[46%] md:max-w-full grow shrink-0">
            <div className="relative flex items-end">
              <Image
                src={getAssetPath("img", "about-2-image-1.png")}
                alt="About Image"
                width={400}
                height={400} // Assuming approximate aspect ratio
                className="border-[12px] border-white rounded-full w-auto h-auto"
              />

              {/* video btn */}
              <div className="relative shrink-0 -ml-[202px] lg:-ml-[262px] md:-ml-[202px] xs:-ml-[242px] -mb-[24px]">
                <Image
                  src={getAssetPath("img", "about-2-image-2.png")}
                  alt="About Image"
                  width={292}
                  height={292}
                  className="border-[8px] border-white rounded-full w-[292px] xs:w-[252px] aspect-square"
                />
                <a
                  href="https://youtu.be/5ppDzM8m9lI?si=zml3HbV176DBsZlg"
                  data-fslightbox="gallery"
                  className="flex items-center justify-center w-[60px] aspect-square bg-white rounded-full text-edyellow absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] before:border before:absolute before:top-[50%] before:-translate-y-[50%] before:left-[50%] before:-translate-x-[50%] before:w-[calc(100%+15px)] before:h-[calc(100%+15px)] before:rounded-full before:transition before:duration-[400ms] hover:bg-edpurple hover:text-white hover:before:border-edpurple"
                >
                  <i className="fa-solid fa-play"></i>
                </a>
              </div>

              {/* vectors */}
              <div>
                <Image
                  src={getAssetPath("img", "about-2-img-vector.svg")}
                  alt="about-2-img-vector.svg"
                  width={50}
                  height={50}
                  className="absolute pointer-events-none top-[60px] right-[65px] -z-[1]"
                />
                <Image
                  src={getAssetPath("img", "about-2-img-vector-2.svg")}
                  alt="about-2-img-vector-2.svg"
                  width={50}
                  height={50}
                  className="absolute pointer-events-none -bottom-[30px] right-0 -z-[1] md:hidden"
                />
              </div>
            </div>
          </div>

          {/* right */}
          <div className="max-w-[54%] md:max-w-full">
            <h6 className="ed-section-sub-title">About us</h6>
            <h2 className="ed-section-title mb-[6px]">
              Learn New{" "}
              <span className="inline-block font-bold relative before:content-[''] before:absolute before:left-0 before:top-[calc(100%-6px)] before:w-[137px] before:h-[14px] before:bg-[url('https://bsonlinecourse.blob.core.windows.net/media/assets/img/banner-2-title-vector.svg')] before:bg-[length:100%_100%]">
                Skills
              </span>{" "}
              To Go Ahead For Your Career
            </h2>
            <p className="text-edgray mb-[34px]">
              Aonsectetur adipiscing elit Aenean scelerisque augue vitae
              consequat Juisque eget congue velit in cursus leo sodales the
              turpis euismod quis sapien euismod quis sapien the.
            </p>
            <ul className="ed-about-list font-medium text-[18px] text-edblue grid grid-cols-2 xxs:grid-cols-1 gap-[20px] xxs:gap-[15px] mb-[52px] *:pl-[40px] *:relative *:before:content-[''] *:before:absolute *:before:left-0 *:before:-top-[3px] *:before:w-[30px] *:before:aspect-square *:before:border *:before:border-edpurple *:before:rounded-full *:before:bg-[url('https://bsonlinecourse.blob.core.windows.net/media/assets/img/icon/checkmark.svg')] *:before:bg-no-repeat *:before:bg-[length:15px_13px] *:before:bg-center">
              <li>Flexible Course Plan</li>
              <li>Educator Support</li>
              <li>Expert mentors</li>
              <li>Lifetime Access</li>
            </ul>
            <Link href="/coming-soon" className="ed-btn">
              know more
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;
