import Link from "next/link";

export default function MobileUserDropdownItem({
  href,
  onClick,
  iconClass,
  iconBgClass,
  iconColorClass,
  label,
  labelColorClass = "text-edblue",
  hoverClass = "hover:bg-gray-50",
  isAction = false,
  actionFn,
}: MobileUserDropdownItemProps) {
  const content = (
    <>
      <div className={`w-[38px] h-[38px] rounded-lg ${iconBgClass} flex items-center justify-center shrink-0`}>
        <i className={`${iconClass} ${iconColorClass} text-[15px]`}></i>
      </div>
      <span className={`text-[16px] ${isAction ? "font-semibold" : "font-medium"} ${labelColorClass}`}>{label}</span>
    </>
  );

  if (isAction && actionFn) {
    return (
      <form action={actionFn} onSubmit={onClick} className="w-full">
        <button type="submit" className={`w-full flex items-center gap-4 pr-4 py-3 rounded-xl ${hoverClass} transition-colors text-left`}>
          {content}
        </button>
      </form>
    );
  }

  return (
    <Link href={href!} onClick={onClick} className={`flex items-center gap-4 pr-4 py-3 rounded-xl ${hoverClass} transition-colors text-left`}>
      {content}
    </Link>
  );
}
