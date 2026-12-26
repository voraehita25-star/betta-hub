import type { Metadata } from "next";
import Link from "next/link";
import { articlesByUpdate } from "@/lib/content";
import { breadcrumbJsonLd, blogItemListJsonLd } from "@/lib/jsonld";
import { ArticleIndex } from "@/components/article-index";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumb } from "@/components/breadcrumb";

export const metadata: Metadata = {
  title: "บทความทั้งหมด",
  description:
    "รวมบทความเรื่องปลากัดทั้งหมดของ BettaHub ทั้งประวัติ สายพันธุ์ จัดตู้ คุณภาพน้ำ อาหาร โรค และการเพาะพันธุ์",
  alternates: {
    canonical: "/articles",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "BettaHub",
    title: "บทความทั้งหมด · BettaHub",
    description: "รวมบทความเรื่องปลากัดทั้งหมดของ BettaHub",
    images: ["/og-default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "บทความทั้งหมด · BettaHub",
    description: "รวมบทความเรื่องปลากัดทั้งหมดของ BettaHub",
    images: ["/og-default.png"],
  },
};

export default function ArticlesIndex() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-8 sm:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "หน้าแรก", path: "/" },
          { name: "บทความ", path: "/articles" },
        ])}
      />
      <JsonLd
        data={blogItemListJsonLd(articlesByUpdate().map((a) => ({ title: a.title, slug: a.slug })))}
      />

      <Breadcrumb current="บทความ" />
      <h1 className="mt-4 mb-6 text-3xl leading-snug font-bold sm:text-[2.6rem]">บทความทั้งหมด</h1>
      <ArticleIndex />
      <p className="mt-6">
        เครื่องมือ:{" "}
        <Link href="/tools/water-change" className="link">
          เครื่องคำนวณเปลี่ยนน้ำตู้ปลากัด
        </Link>
      </p>
    </div>
  );
}
