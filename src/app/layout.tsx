import "./globals.css";
import { ReactNode } from "react";
import { Manrope, Outfit } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footerbar";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "FitnessZone",
  description: "FitnessZone - Your Ultimate Fitness Destination",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${manrope.variable}`}>
      <body className="bg-paper text-ink antialiased">
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1 w-full pt-[76px]">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
