import {
  LayoutDashboard,
  CalendarPlus,
  Briefcase,
  ShoppingBasket,
  Camera,
  type LucideIcon,
} from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const navLinks: NavLink[] = [
  {
    href: '/',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/schedule-pickup',
    label: 'Schedule Pickup',
    icon: CalendarPlus,
  },
  {
    href: '/jobs',
    label: 'Find Jobs',
    icon: Briefcase,
  },
  {
    href: '/market',
    label: 'Market Demands',
    icon: ShoppingBasket,
  },
  {
    href: '/report-waste',
    label: 'Report Waste',
    icon: Camera,
  },
];
