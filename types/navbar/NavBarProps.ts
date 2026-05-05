interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

interface NavLinkProps {
  item: NavItem;
  isMobile: boolean;
  onClose?: () => void;
}

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface BottomBarProps {
  isMobile: boolean;
  openSidebar: (e: React.MouseEvent) => void;
  setSearchOpen: React.Dispatch<React.SetStateAction<boolean>>;
  searchOpen: boolean;
  isSticky: boolean;
}
