import { RootState } from "@/app/store/store";
import {
  CarFrontIcon,
  LayoutDashboard,
  LucideIcon,
  ShoppingBag,
  ShoppingBasket,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { useSelector } from "react-redux";

interface INavBarTypes {
  title: string;
  url: string;
  icon: LucideIcon;
}
function NavLinks() {
  
  const navItems: INavBarTypes[] = [
    {
      title: "Dashboard",
      url: "/",
      icon: LayoutDashboard,
    },
    {
      title: "Inventory ",
      url: "/",
      icon: ShoppingBag,
    },
    {
      title: "Products",
      url: "/product",
      icon: ShoppingBasket,
    },
  ];

  const isOpen = useSelector((state : RootState) => state.toggleSidebar.isSideBarCollapsed)
  return (
    <div>
      {navItems.map((item) => (
        <div
          key={item.title}
          className={`py-4 group w-full flex items-center `}
        >
          <Link
            href={item.url}
            className={`text-opacity-100 font-semibold text-base  hover:dark:text-white/60
                 hover:text-black/50 flex items-center ${isOpen ? "justify-start" : "justify-center"}  space-x-2 w-full`}
          >
            <span> 
            <item.icon />
            </span>
            <span className={`${isOpen ? "block" : "hidden"} `}>{item.title}</span>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default NavLinks;
