import type { Metadata } from "next";
import { Geist, Geist_Mono, Quicksand } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Brown Macro Calculator",
  description:
    "A premium nutrition and meal-planning platform that makes healthy eating feel simple, enjoyable and achievable",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={` ${quicksand.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col bg-[#254F3D] text-center text-[#F8F5EF]">
        <header className="w-full">
          <h1 className="text-5xl font-medium tracking-wide text-[#F8F5EF] md:text-6xl pt-16">
            Brown Macro Calculator
          </h1>
        </header>
        {children}
      </body>
    </html>
  );
}
