import type { Metadata, Viewport } from "next";
import { Battambang, Cormorant_Garamond, Koulen, Moul, Pinyon_Script } from "next/font/google";
import { GoldDefs } from "@/components/ui/GoldDefs";
import { wedding } from "@/config/wedding";
import "./globals.css";

const battambang = Battambang({
  variable: "--font-battambang-src",
  weight: ["300", "400", "700"],
  subsets: ["khmer", "latin"],
  display: "swap",
});

const moul = Moul({
  variable: "--font-moul-src",
  weight: "400",
  subsets: ["khmer", "latin"],
  display: "swap",
});

const koulen = Koulen({
  variable: "--font-koulen-src",
  weight: "400",
  subsets: ["khmer", "latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant-src",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon-src",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: wedding.meta.title,
  description: wedding.meta.description,
  openGraph: {
    title: wedding.meta.title,
    description: wedding.meta.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F3E9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={wedding.meta.lang}
      className={`${battambang.variable} ${moul.variable} ${koulen.variable} ${cormorant.variable} ${pinyon.variable} antialiased`}
    >
      <body className="min-h-svh">
        <GoldDefs />
        {children}
      </body>
    </html>
  );
}
