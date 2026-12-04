import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ShikhoDrive — How to Train Your AI | Stage 1 Static Prototype",
  description:
    "ShikhoDrive helps university students in Bangladesh learn AI through visual lessons, train models in guided cloud labs, analyze results, and build practical projects. Stage 1 static frontend prototype for Aethermind 2026.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F7FA] text-[#10243B] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
