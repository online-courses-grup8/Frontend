import { getAssetPath } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";

const HomeBanner = () => {
  return (
    <section className="ed-2-banner bg-edoffwhite pt-[120px] pb-[190px] relative z-[1] overflow-hidden">
      <div className="container max-w-[71.6%] xxxl:max-w-[86.5%] xxl:max-w-[90.6%] mx-auto">
        <div className="flex md:flex-col gap-x-[112px] gap-y-[40px] items-center">
          {/* banner text */}
          <div className="max-w-[49%] xxxl:max-w-[45.5%] md:max-w-full shrink-0">
            <h6 className="ed-section-sub-title !text-black before:!content-none">
              ONLINE <span className="text-edpurple">Learning</span> COURSE
            </h6>
            <h1 className="font-medium text-[clamp(35px,5.4vw,80px)] text-edblue tracking-tight leading-[1.12] mb-[25px]">
              Explore Your Skills With{" "}
              <span className="font-bold">
                <span className="inline-block text-edpurple relative before:content-[''] before:absolute before:left-0 before:top-[calc(100%-6px)] before:w-[240px] before:h-[21px] before:bg-[url('https://bsonlinecourse.blob.core.windows.net/media/assets/img/banner-2-title-vector.svg')]">
                  Online
                </span>{" "}
                Class
              </span>
            </h1>
            <p className="text-edgray font-medium mb-[41px]">
              Smply dummy text of the printing and typesetting industry. Lorem
              Ipsum has been the industry’s standard dummy text ever since the
              1500s, when an unknown printer took a galley of type and scrambled
            </p>
            <div className="flex flex-wrap gap-[10px]">
              <Link
                href="/courses"
                className="ed-btn !bg-transparent border border-edpurple !text-edpurple hover:!bg-edpurple hover:!text-white"
              >
                start a course
              </Link>
              <Link
                href="/coming-soon"
                className="ed-btn !bg-transparent border border-black !text-black hover:!bg-black hover:!text-white"
              >
                about us
              </Link>
            </div>
          </div>

          {/* banner image */}
          <div className="max-w-[51%] md:max-w-full">
            <div className="w-max relative z-[1] flex gap-[30px] items-center">
              <Image
                src={getAssetPath("img", "banner-2-img-1.jpg")}
                alt="banner-2 image-1"
                width={241}
                height={338} // Based on aspect-[261/366] and 241px max-w roughly 338px
                className="border-[10px] border-white rounded-[20px] max-w-[241px] aspect-[261/366] object-cover"
              />
              <Image
                src={getAssetPath("img", "banner-2-img-2.jpg")}
                alt="banner-2 image-2"
                width={300}
                height={400} // Approximate placeholder sizes
                className="rounded-[20px] w-auto h-auto"
              />

              {/* vectors */}
              <div>
                <div className="w-[242px] aspect-square rounded-full bg-edpurple opacity-80 blur-[110px] absolute -z-[1] bottom-0 left-[163px]"></div>
                <Image
                  src={getAssetPath("img", "banner-2-img-vector-1.svg")}
                  alt="vector"
                  width={100}
                  height={100}
                  className="pointer-events-none absolute -z-10 top-[30px] -left-[35px]"
                />
                <Image
                  src={getAssetPath("img", "banner-2-img-vector-2.svg")}
                  alt="vector"
                  width={100}
                  height={100}
                  className="pointer-events-none absolute -z-10 -top-[50px] -right-[40px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* vector */}
      <div>
        <Image
          src={getAssetPath("img", "banner-2-vector-1.svg")}
          alt="vector"
          width={100}
          height={100}
          className="pointer-events-none absolute -z-[1] top-[135px] left-[38px] xxxl:hidden"
        />
        <Image
          src={getAssetPath("img", "banner-2-vector-2.svg")}
          alt="vector"
          width={100}
          height={100}
          className="pointer-events-none absolute -z-[1] bottom-0 left-0"
        />
        <Image
          src={getAssetPath("img", "banner-2-vector-3.svg")}
          alt="vector"
          width={100}
          height={100}
          className="pointer-events-none absolute -z-[1] -bottom-[8px] right-0"
        />
      </div>
    </section>
  );
};

export default HomeBanner;
