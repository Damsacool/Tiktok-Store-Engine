import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { business } from "@/data/business";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: business.name,
  description: business.heroSubtitle,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable}`}
      style={
        {
          "--color-primary": business.primaryColor,
          "--color-accent": business.secondaryColor,
        } as React.CSSProperties
      }
    >
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
