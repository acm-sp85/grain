import type { Metadata } from "next";
import { Jost, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "GRAIN — Analog Renaissance",
  description:
    "GRAIN is a documentary by Alex Contell and Tommaso Sacconi that explores the stories of those committed to using film in modern day photography.",
  openGraph: {
    title: "GRAIN — Analog Renaissance",
    description:
      "A documentary by Alex Contell and Tommaso Sacconi exploring modern analog film photography.",
    type: "website",
    siteName: "GRAIN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-[#0f0f0f] text-white antialiased">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
