import Link from "next/link";
import { useState } from "react";

export default function NavLink({ item, isMobile, onClose }: NavLinkProps) {
  const [open, setOpen] = useState(false);
  const hasChildren = Boolean(item.children?.length);

  const toggle = () => {
    if (isMobile && hasChildren) setOpen((prev) => !prev);
  };

  return (
    <li
      className={`relative ${hasChildren ? "has-sub-menu" : ""} ${open ? "active" : ""}`}
    >
      {item.href && !hasChildren ? (
        <Link href={item.href} onClick={onClose}>
          {item.label}
        </Link>
      ) : (
        <a
          role="button"
          className="cursor-pointer"
          onClick={toggle}
        >
          {item.label}
        </a>
      )}

      {hasChildren && (
        <ul
          className={`ed-header-submenu ${open && isMobile ? "mobile-open" : ""}`}
        >
          {item.children!.map((child) => (
            <li key={child.href}>
              <Link href={child.href} onClick={onClose}>
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
