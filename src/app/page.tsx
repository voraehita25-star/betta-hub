import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles, articlesByUpdate } from "@/lib/content";
import { ArticleIndex } from "@/components/article-index";
import { JsonLd } from "@/components/json-ld";
import { websiteJsonLd, blogItemListJsonLd } from "@/lib/jsonld";
import { MIN_LITERS_PER_BETTA, WEEKLY_CHANGE_MAX_PCT, WEEKLY_CHANGE_MIN_PCT } from "@/lib/care-math";
import { formatThaiDate } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
};

const JARS = [
  { label: "สายพันธุ์", href: "/articles/betta-types", image: "/images/betta-red.jpg" },
  { label: "จัดตู้", href: "/articles/setup-betta-tank", image: "/images/betta-white.jpg" },
  { label: "โรคและอาการ", href: "/articles/betta-diseases", image: "/images/betta-blue.jpg" },
  { label: "เพาะพันธุ์", href: "/articles/betta-breeding", image: "/images/hero.jpg" },
];

const CARE_FACTS = [
  { label: "ขนาดตู้", value: `${MIN_LITERS_PER_BETTA} ลิตรขึ้นไปต่อ 1 ตัว`, href: "/articles/setup-betta-tank#size" },
  { label: "อุณหภูมิน้ำ", value: "24–28°C", href: "/articles/betta-water#temperature" },
  {
    label: "เปลี่ยนน้ำ",
    value: `${WEEKLY_CHANGE_MIN_PCT}–${WEEKLY_CHANGE_MAX_PCT}% ทุกสัปดาห์`,
    href: "/tools/water-change",
  },
  { label: "อาหารเม็ด", value: "3–4 เม็ด วันละ 1–2 มื้อ", href: "/articles/feeding-betta#howmuch" },
  { label: "ตัวผู้ในตู้เดียวกัน", value: "ไม่เกิน 1 ตัว", href: "/articles/betta-types#behavior" },
];

const RECENT_COUNT = 5;

export default function Home() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd
        data={blogItemListJsonLd(
          articles.filter((a) => a.available).map((a) => ({ title: a.title, slug: a.slug })),
        )}
      />

      <section className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 sm:pt-14 sm:pb-10">
        <h1 className="text-4xl leading-tight font-bold sm:text-5xl sm:leading-tight">
          สารานุกรมปลากัด
        </h1>
        <p className="mt-4 max-w-[40rem] text-lg leading-relaxed">
          ปลากัดมาจากไหน แต่ละพันธุ์ต่างกันตรงไหน เลี้ยงในตู้แบบไหน ป่วยแล้วทำอะไรได้บ้าง
          ทุกหน้าบอกแหล่งอ้างอิงไว้ท้ายเรื่อง
        </p>
      </section>

      <nav aria-label="เรื่องที่คนเปิดอ่านบ่อย" className="bg-tank text-tank-foreground">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 pb-6 sm:px-8 md:grid-cols-4 md:gap-4">
          {JARS.map((jar, index) => (
            <li key={jar.href}>
              <Link href={jar.href} className="group block focus-visible:outline-tank-foreground">
                <span className="jar block aspect-[3/4]">
                  <Image
                    src={jar.image}
                    alt=""
                    fill
                    loading="eager"
                    fetchPriority={index === 0 ? "high" : undefined}
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="object-cover"
                  />
                </span>
                <span className="mt-3 block font-heading text-lg font-semibold underline-offset-4 group-hover:underline">
                  {jar.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="index" className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <h2 id="index" className="mb-4 text-2xl font-bold">
          สารบัญ
        </h2>
        <ArticleIndex />
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-14 sm:px-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <section aria-labelledby="care-facts">
          <h2 id="care-facts" className="text-2xl font-bold">
            ตัวเลขที่ต้องใช้ตอนเลี้ยง
          </h2>
          <table className="mt-4 w-full border-t border-foreground text-left">
            <tbody>
              {CARE_FACTS.map((fact) => (
                <tr key={fact.label} className="border-b border-border">
                  <th scope="row" className="py-3 pr-4 align-top font-semibold">
                    {fact.label}
                  </th>
                  <td className="py-3 pr-4 align-top">{fact.value}</td>
                  <td className="py-3 text-right align-top">
                    <Link href={fact.href} className="link" aria-label={`ที่มาของตัวเลข${fact.label}`}>
                      ที่มา
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="recent">
          <h2 id="recent" className="text-2xl font-bold">
            แก้ไขล่าสุด
          </h2>
          <ul className="mt-4 border-t border-foreground">
            {articlesByUpdate()
              .slice(0, RECENT_COUNT)
              .map((article) => (
                <li key={article.slug} className="border-b border-border py-3">
                  <Link href={`/articles/${article.slug}`} className="link leading-snug">
                    {article.title}
                  </Link>
                  <time
                    dateTime={article.updated ?? article.date}
                    className="block text-sm text-muted-foreground"
                  >
                    {formatThaiDate(article.updated ?? article.date)}
                  </time>
                </li>
              ))}
          </ul>
        </section>
      </div>
    </>
  );
}
