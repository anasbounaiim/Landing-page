import type { Metadata } from "next";
import { Cairo, Cormorant_Garamond, Josefin_Sans } from "next/font/google";
import "./globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Turath | Natural skincare rituals",
  description:
    "A premium natural skincare and haircare landing page for Turath.",
  icons: {
    icon: "/Turath.svg",
    shortcut: "/Turath.svg",
    apple: "/Turath.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${josefin.variable} ${cairo.variable} ${cormorant.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
