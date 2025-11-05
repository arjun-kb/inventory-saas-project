"use client";
import Image from "next/image";
import NavLinks from "../molecules/nav-links";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { ArrowRight } from "lucide-react";
import { toggleSidebar } from "@/app/store/toggle-sidebar/toggle-sidebar";

function SideNavBar() {

    const dispatch = useDispatch()
  const isOpen = useSelector(
    (state: RootState) => state.toggleSidebar.isSideBarCollapsed
  );
  return (
    <div
      className={`bg-white/80 dark:bg-gray-800 h-screen ${
        isOpen ? "w-52" : "w-20"
      }
        pt-6 pb-10 px-4 flex flex-col items-center justify-between transition-all ease-in-out duration-200 `}
    >
      <div>
        <div
          className={` flex items-center ${
            isOpen ? "justify-center" : "justify-start"
          } space-x-1`}
        >
          <Image
            src={"/assets/cart-logo.webp"}
            width={40}
            height={40}
            alt={"inventory logo"}
          />

          <div
            className={` ${
              isOpen ? "block" : "hidden"
            }  text-lg font-bold  text-nowrap`}
          >
            Company Logo
          </div>
        </div>
        <div className="h-px bg-black dark:bg-white rounded-full w-full my-4"></div>
        <NavLinks />
      </div>
      {isOpen ? (
        <div className="text-xs text-nowrap">&copy; {`2025 Inventory App Company `}</div>
      ) : (
        <div onClick={() =>dispatch(toggleSidebar())} className="cursor-pointer bg-gray-50 dark:bg-gray-500 rounded-full p-2">
            <ArrowRight />
        </div>
      )}
    </div>
  );
}

export default SideNavBar;
