import { getAssetPath } from "@/lib/assets";
import { BreadcrumbProps } from "@/types/Breadcrumb";
import Link from "next/link";

const Breadcrumb = ({ Label }: BreadcrumbProps) => {
  const vector1Svg = getAssetPath("img", "breadcrumb-vector-1.svg");
  const vector2Svg = getAssetPath("img", "breadcrumb-vector-2.svg");
  return (
    <>
      <section className="pt-[327px] xl:pt-[287px] lg:pt-[237px] sm:pt-[200px] xxs:pt-[180px] pb-[158px] xl:pb-[118px] lg:pb-[98px] sm:pb-[68px] xs:pb-[48px] text-center bg-[url('https://bsonlinecourse.blob.core.windows.net/media/assets/img/breadcrumb-bg.jpg')] bg-no-repeat bg-cover bg-center relative z-[1] overflow-hidden before:absolute before:-z-[1] before:inset-0 before:bg-edblue/70 before:pointer-events-none">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          <h1 className="font-semibold text-[clamp(35px,6vw,56px)] text-white">
            {Label}
          </h1>
          <ul className="flex items-center justify-center gap-[8.8px] text-white">
            <li>
              <Link href="/" className="text-edyellow">
                Home
              </Link>
            </li>
            <li>
              <span className="text-[12px]">
                <i className="fa-solid fa-angle-double-right"></i>
              </span>
            </li>
            <li>{Label}</li>
          </ul>
        </div>

        <div className="vectors">
          <img
            src={vector1Svg}
            alt="vector"
            className="absolute -z-[1] pointer-events-none bottom-[34px] left-0 xl:left-auto xl:right-[90%]"
          />
          <img
            src={vector2Svg}
            alt="vector"
            className="absolute -z-[1] pointer-events-none bottom-0 right-0 xl:right-auto xl:left-[60%]"
          />
        </div>
      </section>
    </>
  );
};

export default Breadcrumb;
