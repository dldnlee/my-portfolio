import type { Metadata } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eun Won Lee | Product Engineer",
  description: "Product Engineer specializing in React, Next.js, Node.js, and modern web technologies. Available for freelance projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body
        className={`${inter.variable} ${notoSansKr.variable} antialiased font-sans`}
        style={{ fontFamily: "var(--font-inter), var(--font-noto-sans-kr), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
