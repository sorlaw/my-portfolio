import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Putra Jangjaya — Frontend Developer",
  description:
    "Frontend Developer (React, TypeScript, React Native) | Building Banking & Fintech Applications at PT Savvyware Teknologi Indonesia.",
  metadataBase: new URL("https://sorlaw.github.io"),
  openGraph: {
    title: "Putra Jangjaya — Frontend Developer",
    description:
      "Frontend Developer (React, TypeScript, React Native) | Building Banking & Fintech Applications at PT Savvyware Teknologi Indonesia.",
    url: "https://sorlaw.github.io/my-portfolio/",
    siteName: "Putra Jangjaya",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Putra Jangjaya — Frontend Developer",
    description:
      "Frontend Developer (React, TypeScript, React Native) | Building Banking & Fintech Applications at PT Savvyware Teknologi Indonesia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
