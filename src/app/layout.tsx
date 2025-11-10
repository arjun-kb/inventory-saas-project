import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SideNavBar from "./(components)/templates/side-nav-bar";
import Header from "./(components)/templates/header";
import Providers from "./(components)/templates/providers";
import ThemeProviderWrapper from "./(components)/templates/theme-provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Inventory App",
  description: "Inventory App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased  `}
      >
        <Providers>
          <ThemeProviderWrapper>
            <div className="flex w-full h-full text-black dark:text-white overflow-hidden">
              <SideNavBar />
              <div className="flex flex-col grow">
                <Header />
                <div className="bg-gray-100 dark:bg-gray-500 ">
                  {children}
                </div>
              </div>
            </div>
          </ThemeProviderWrapper>
        </Providers>
      </body>
    </html>
  );
}
