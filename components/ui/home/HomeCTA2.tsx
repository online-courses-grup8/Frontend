import Link from "next/link";

const HomeCTA2 = () => {
  return (
    <section className="mt-[120px] xl:mt-[80px] md:mt-[60px]">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px] bg-[url('https://bsonlinecourse.blob.core.windows.net/media/assets/img/cta-3-bg.jpg')] bg-no-repeat bg-cover bg-center rounded-[20px] overflow-hidden text-center py-[120px] xl:py-[80px] md:py-[60px] relative z-[1] before:content-[''] before:absolute before:inset-0 before:bg-edpurple/80 before:-z-[1]">
        <div className="max-w-[570px] mx-auto">
          <h6 className="ed-section-sub-title ed-section-sub-title--white mr-[48px]">
            Online Class
          </h6>
          <h2 className="ed-section-title !text-white mb-[18px]">
            Expert Instructor Live Classes Here!
          </h2>
          <Link
            href="/courses"
            className="ed-btn !h-[56px] !bg-white !text-black gap-[10px] hover:!bg-edyellow hover:!text-edblue"
          >
            Join Courses{" "}
            <span className="icon">
              <i className="fa-solid fa-arrow-right-long"></i>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeCTA2;
