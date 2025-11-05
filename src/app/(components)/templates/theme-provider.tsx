"use client"
import { RootState } from "@/app/store/store";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

function ThemeProviderWrapper({children} : {children : React.ReactNode}) {
  const mode = useSelector((state: RootState) => state.theme.mode);

  useEffect(() => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  return <div>{children}</div>;
}

export default ThemeProviderWrapper;
