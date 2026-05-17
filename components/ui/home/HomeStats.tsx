import Image from "next/image";
import { getAssetPath } from "@/lib/assets";
import { fetchStats } from "@/services/stats-service";
import { STATS_ITEMS } from "@/constants/stats-constants";

const HomeStats = async () => {
  const dynamicStats = await fetchStats();

  const stats = STATS_ITEMS.map((item) => {
    const val = dynamicStats ? dynamicStats[item.key] : item.defaultVal;
    return {
      id: item.id,
      icon: item.icon,
      value: `${val.toLocaleString()}+`,
      label: item.label,
    };
  });

  return (
    <section className="py-[80px] bg-edblue">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
        <div className="flex md:flex-wrap gap-[70px] lg:gap-[50px] *:flex-auto">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="text-white text-center md:w-[45%] shrink-0 pr-[80px] lg:pr-[60px] last:pr-0 border-r border-white/20 last:border-0 md:even:pr-0 md:even:border-r-0 xs:pr-0 xs:border-r-0"
            >
              <div className="w-max max-w-full mx-auto mb-[7px]">
                <Image
                  src={getAssetPath("img", stat.icon)}
                  alt="icon"
                  width={50}
                  height={50}
                  className="w-auto h-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-[36px]">{stat.value}</h3>
              <h6 className="font-medium">{stat.label}</h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeStats;

