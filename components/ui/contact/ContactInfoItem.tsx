import Image from "next/image";
interface ContactInfoProps {
  iconSrc: string;
  label: string;
  value: string;
  href?: string;
}
const ContactInfoItem = ({ iconSrc, label, value, href }: ContactInfoProps) => {
  return (
    <div className="flex flex-wrap xxs:flex-col items-center xxs:items-start gap-[20px] gap-y-[10px] pb-[20px]  text-white border-b border-white/30 last:border-0 last:pb-0 pt-3">
      <span className="icon shrink-0 border border-dashed border-white rounded-full h-[62px] w-[62px] flex items-center justify-center ">
        <Image src={iconSrc} alt={`${label} icon`} width={24} height={24} />
      </span>

      <div className="txt">
        <span className="font-normal ">{label}</span>
        <h4 className="font-medium text-[24px] xxs:text-[22px]">
          {href ? (
            <a href={href} className="hover:text-white/80 transition-colors">
              {value}
            </a>
          ) : (
            value
          )}
        </h4>
      </div>
    </div>
  );
};

export default ContactInfoItem;
