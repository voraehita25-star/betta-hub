import type { Metadata, Viewport } from "next";
import "./globals.css";
import { bodyFont, headingFont } from "@/app/fonts";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getSiteUrl } from "@/lib/site";

// โทเค็นยืนยันความเป็นเจ้าของเว็บ — ตั้งใน Vercel env (Production) เมื่อสมัคร Search Console / Bing
// ปล่อยว่าง = ไม่ emit meta (preview ก็ noindex อยู่แล้ว) → ปลอดภัยที่จะ ship ไว้ก่อน
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

// theme-color ของแถบ browser บนมือถือ = สี --background
export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "BettaHub สารานุกรมปลากัด สายพันธุ์ การเลี้ยง โรค และอุปกรณ์",
    template: "%s · BettaHub",
  },
  description:
    "ข้อมูลปลากัดภาษาไทยแบบละเอียด ประวัติ สายพันธุ์ การจัดตู้ คุณภาพน้ำ อาหาร โรค และการเพาะพันธุ์ มีแหล่งอ้างอิงท้ายทุกบทความ",
  keywords: ["ปลากัด", "ตู้ปลา", "เครื่องกรอง", "เลี้ยงปลากัด", "อุปกรณ์ตู้ปลา", "ปลาสวยงาม"],
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: "/",
    title: "BettaHub สารานุกรมปลากัด",
    description: "ข้อมูลปลากัดภาษาไทยแบบละเอียด มีแหล่งอ้างอิงท้ายทุกบทความ",
    siteName: "BettaHub",
    images: [
      {
        url: "/images/hero.jpg",
        // ตรงกับไฟล์จริง public/images/hero.jpg (1800×1200, 3:2) — เดิมประกาศ 1200×630 ไม่ตรง ทำให้ crawler ครอป/ย่อเพี้ยน
        width: 1800,
        height: 1200,
        alt: "BettaHub สารานุกรมปลากัด",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BettaHub สารานุกรมปลากัด",
    description: "ข้อมูลปลากัดภาษาไทยแบบละเอียด มีแหล่งอ้างอิงท้ายทุกบทความ",
    images: ["/images/hero.jpg"],
  },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${bodyFont.variable} ${headingFont.variable}`}>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-foreground focus:px-4 focus:py-2 focus:text-background focus:outline-none focus:ring-2 focus:ring-ring"
        >
          ข้ามไปยังเนื้อหา
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 scroll-mt-16 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
