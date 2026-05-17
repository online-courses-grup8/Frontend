import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/lib/assets";

const HomeCTA = () => {
  return (
    <section className="ed-2-cta overflow-hidden bg-edpurple pt-[15px] md:pt-[40px] relative z-[1] before:content-[''] before:absolute before:inset-0 before:bg-[url('https://bsonlinecourse.blob.core.windows.net/media/assets/img/cta-2-vector.png')] before:bg-center before:bg-no-repeat before:bg-cover before:-z-[1]">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
        <div className="flex md:flex-col gap-y-[15px] items-center justify-between">
          {/* text */}
          <div className="max-w-[600px] md:max-w-full shrink-0 relative">
            <h3 className="font-semibold text-[36px] sm:text-[32px] xxs:text-[28px] text-white leading-[1.4] mb-[41px] xxs:mb-[31px]">
              15% Offer For All Categories Courses
            </h3>
            <Link
              href="/courses"
              className="ed-btn !h-[56px] !bg-white !text-black gap-[10px] hover:!bg-edyellow hover:!text-edblue inline-flex items-center"
            >
              Join Courses{" "}
              <span className="icon">
                <i className="fa-solid fa-arrow-right-long"></i>
              </span>
            </Link>

            {/* vector */}
            <Image
              src={getAssetPath("img", "cta-2-txt-vector.svg")}
              alt="vector"
              width={50}
              height={50}
              className="absolute bottom-[10px] left-[37%] xs:left-[75%]"
            />
          </div>

          {/* image */}
          <div className="mr-[40px] lg:mr-0 relative z-[1] shrink-0">
            <Image
              src={getAssetPath("img", "cta-2-img.png")}
              alt="image"
              width={400}
              height={400}
              className="w-auto h-auto"
            />
            {/* vector */}
            <div className="aspect-square w-[386px] border-[57px] border-edyellow rounded-full absolute bottom-0 right-[25%] translate-y-[50%] -z-[1]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCTA;
