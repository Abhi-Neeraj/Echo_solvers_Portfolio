import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ECHO SOLVERS | High-End Technology Problem Solvers",
  description: "Building intelligent systems, innovative technologies, robotics, AI, automation, and custom technology solutions for ambitious organizations. You bring the problem. We engineer the solution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable} dark`}>
      <body className="antialiased font-mono bg-black text-white selection:bg-[#00f3ff] selection:text-black">
        {children}
      </body>
    </html>
  );
}
