"use client";
import { Menu, MoonIcon, PanelLeftOpen, Settings, Sun } from "lucide-react";
import SearchInput from "../organisms/search-input";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { toggleTheme } from "@/app/store/themeSlices/theme-slice";
import { toggleSidebar } from "@/app/store/toggle-sidebar/toggle-sidebar";
import { useCallback } from "react";

const Header = () => {
  const dispatch = useDispatch();

const mode = useSelector((state: RootState) => state.theme.mode);
const isOpened = useSelector((state: RootState) => state.toggleSidebar.isSideBarCollapsed);

  const handleToggleSidebar = useCallback(() => {
    dispatch(toggleSidebar());
  }, [dispatch]);

  const handleToggleTheme = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  return (
    <div className="dark:bg-gray-800 w-full  flex items-center justify-between shadow-xl p-4">
      <div className="flex items-center justify-center space-x-5">
        <div
          onClick={handleToggleSidebar}
          className=" rounded-full cursor-pointer"
        >
          {!isOpened ? (
            <PanelLeftOpen className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5 text-black dark:text-white rounded-full" />
          )}
        </div>
        <SearchInput />
      </div>
      <div className="flex items-center justify-center space-x-5 cursor-pointer">
        <div onClick={handleToggleTheme}>
          {mode === "light" ? (
            <MoonIcon className={`text-gray-800`} />
          ) : (
            <Sun className={`text-yellow-400`} />
          )}
        </div>
        <div className="  rounded-full border-2 overflow-hidden cursor-pointer">
          <Image
            src={"/assets/profile.png"}
            alt="profile image"
            width={20}
            height={20}
            priority
            className="object-cover"
          />
        </div>
        <div className="cursor-pointer">
          <Settings />
        </div>
      </div>
    </div>
  );
};

export default Header;
