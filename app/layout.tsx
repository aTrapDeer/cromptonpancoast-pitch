import type { Metadata } from "next";
import { Playfair_Display, Open_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Crompton Pancoast Law | Premier Trial Attorneys | St. Louis",
  description:
    "Crompton Pancoast is a premier trial firm serving clients in metropolitan St. Louis, central Illinois, and Southern Illinois. Personal injury, medical malpractice, and wrongful death attorneys.",
  keywords:
    "personal injury lawyer, medical malpractice attorney, wrongful death lawyer, St. Louis attorney, trial lawyer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${openSans.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
