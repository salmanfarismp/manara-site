import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Manara Global Business Solutions | UAE Company Formation & Business Setup",
  description:
    "Launch your UAE company fast with Manara Global Business Solutions. 100% foreign ownership, trade license issued within 48 hours starting from AED 3,500, and 1-Visa packages from AED 6,999.",
  keywords: [
    "UAE company formation",
    "Dubai business setup",
    "Freezone company setup Dubai",
    "Mainland DED license Dubai",
    "1 Visa business setup package AED 6999",
    "Certificate attestation UAE",
    "Manara Global Business Solutions",
  ],
  openGraph: {
    title:
      "Manara Global Business Solutions | UAE Company Formation & Business Setup",
    description:
      "100% Foreign Ownership, guaranteed trade license delivery within 48 hours, and transparent Freezone or Mainland incorporation in Dubai starting from AED 3,500.",
    type: "website",
    locale: "en_AE",
    siteName: "Manara Global Business Solutions",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="bg-ice text-navy-900 font-sans min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
