import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import Script from "next/script";
import { AgeGate } from "@/components/age-gate";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: {
    default: "丝缕图志",
    template: "%s · 丝缕图志",
  },
  description:
    "给年满二十一岁读者的视觉图志：职业棚拍里的英国魅力与轻挑，工作室、风格和已核年龄的公开宣传照。",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* next/font has no Chinese subset for Noto SC; this stylesheet supplies the CJK ranges. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={fraunces.variable}>
        <Script id="age-gate" strategy="beforeInteractive">
          {`try{if(localStorage.getItem("sheer-ledger-21")==="yes")document.documentElement.dataset.age="yes"}catch(e){}`}
        </Script>
        <AgeGate />
        <div id="atlas">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
