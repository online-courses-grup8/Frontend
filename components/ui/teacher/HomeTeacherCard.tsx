import { TeacherCardProps } from "@/types/teacher/TeacherCardProps";
import Link from "next/link";

const HomeTeacherCard = ({
  slug,
  image,
  name,
  role,
  socialLinks,
  detailsUrl,
}: TeacherCardProps) => {
  const teacherUrl = detailsUrl || (slug ? `/teachers/${slug}` : "#");

  return (
    <div className="text-center group">
      {/* img */}
      <div className="relative mb-[18px] overflow-hidden rounded-[12px]">
        <img
          src={image}
          alt={`${name} image`}
          className="w-full aspect-[270/320] object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* socials */}
        {socialLinks && socialLinks.length > 0 && (
          <div className="et-member-socials absolute right-[20px] md:right-[15px] top-[20px] md:top-[15px] z-[1]">
            <div className="et-member-socials__icon w-[40px] md:w-[35px] aspect-square rounded-full border border-white flex items-center justify-center group-hover:bg-white cursor-pointer transition-colors duration-300">
              <svg
                width="17"
                height="20"
                viewBox="0 0 13 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.89361 9.41703C9.22284 9.41703 8.61849 9.70668 8.19906 10.1675L4.42637 7.83088C4.52995 7.56611 4.58305 7.28429 4.58294 6.99999C4.58307 6.71568 4.52997 6.43386 4.42637 6.16909L8.19906 3.83238C8.61851 4.29318 9.22284 4.58297 9.89361 4.58297C11.1572 4.58297 12.1851 3.55501 12.1851 2.29143C12.1851 1.02785 11.1572 0 9.89361 0C8.63005 0 7.60209 1.02796 7.60209 2.29154C7.60204 2.57583 7.65514 2.85763 7.75866 3.1224L3.98608 5.45903C3.56663 4.99824 2.96231 4.70845 2.29154 4.70845C1.02796 4.70845 0 5.73652 0 6.99999C0 8.26354 1.02796 9.29152 2.29154 9.29152C2.96228 9.29152 3.56666 9.00185 3.98608 8.54094L7.75869 10.8776C7.65515 11.1424 7.60204 11.4242 7.60209 11.7085C7.60209 12.972 8.63003 14 9.89361 14C11.1572 14 12.1851 12.972 12.1851 11.7086C12.1851 10.445 11.1572 9.41703 9.89361 9.41703ZM8.43766 2.29154C8.43766 1.48873 9.09082 0.835596 9.89361 0.835596C10.6964 0.835596 11.3495 1.48873 11.3495 2.29154C11.3495 3.09435 10.6964 3.74748 9.89361 3.74748C9.09079 3.74748 8.43766 3.09432 8.43766 2.29154ZM2.29154 8.45593C1.48862 8.45593 0.835487 7.80277 0.835487 6.99999C0.835487 6.1972 1.48862 5.54404 2.29154 5.54404C3.09435 5.54404 3.74737 6.1972 3.74737 6.99999C3.74737 7.80277 3.09432 8.45593 2.29154 8.45593ZM8.43766 11.7085C8.43766 10.9057 9.09082 10.2525 9.89361 10.2525C10.6964 10.2525 11.3495 10.9057 11.3495 11.7084C11.3495 12.5112 10.6964 13.1644 9.89361 13.1644C9.09079 13.1644 8.43766 12.5112 8.43766 11.7084V11.7085Z"
                  className="fill-white group-hover:fill-edpurple duration-[400ms]"
                />
              </svg>
            </div>
            <div className="et-speaker__socials flex flex-col gap-[8px] absolute -z-[2] text-[14px] opacity-0 transition duration-[400ms] top-[calc(100%+8px)] -translate-y-[50px] group-hover:translate-y-0 group-hover:opacity-100">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border bg-white text-[18px] text-edpurple w-[40px] md:w-[35px] aspect-square flex items-center justify-center rounded-full hover:border-edpurple hover:bg-transparent transition-all duration-300"
                >
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* txt */}
      <div>
        <h6 className="font-semibold text-[18px] text-edblue mb-[12px]">
          <Link href={teacherUrl} className="hover:text-edyellow transition-colors duration-300">
            {name}
          </Link>
        </h6>
        <span className="text-edgray">{role}</span>
      </div>
    </div>
  );
};

export default HomeTeacherCard;
