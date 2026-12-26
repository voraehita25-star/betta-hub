import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/lib/content";
import { ArticleIndex } from "@/components/article-index";
import { JsonLd } from "@/components/json-ld";
import { websiteJsonLd, blogItemListJsonLd } from "@/lib/jsonld";
import { MIN_LITERS_PER_BETTA, WEEKLY_CHANGE_MAX_PCT, WEEKLY_CHANGE_MIN_PCT } from "@/lib/care-math";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
};

const SHORTCUTS = [
  { label: "สายพันธุ์", href: "/articles/betta-types" },
  { label: "จัดตู้", href: "/articles/setup-betta-tank" },
  { label: "โรคและอาการ", href: "/articles/betta-diseases" },
  { label: "เพาะพันธุ์", href: "/articles/betta-breeding" },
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

export default function Home() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd
        data={blogItemListJsonLd(
          articles.filter((a) => a.available).map((a) => ({ title: a.title, slug: a.slug })),
        )}
      />

      <section className="bg-tank text-tank-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-x-8 px-5 pt-10 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:pt-0">
          <div>
            <h1 className="text-4xl leading-tight font-bold sm:text-5xl sm:leading-tight">
              สารานุกรมปลากัด
            </h1>
            <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-pretty">
              ปลากัดมาจากไหน แต่ละพันธุ์ต่างกันตรงไหน เลี้ยงในตู้แบบไหน ป่วยแล้วทำอะไรได้บ้าง
              ทุกหน้าบอกแหล่งอ้างอิงไว้ท้ายเรื่อง
            </p>
            <nav aria-label="ทางลัด" className="mt-6">
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {SHORTCUTS.map((shortcut) => (
                  <li key={shortcut.href}>
                    <Link
                      href={shortcut.href}
                      className="font-heading text-lg font-semibold underline decoration-tank-foreground/40 underline-offset-4 hover:decoration-tank-foreground focus-visible:outline-tank-foreground"
                    >
                      {shortcut.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <Image
            src="/images/hero.jpg"
            alt="ปลากัดสีแดงครีบยาว หางแผ่เป็นครึ่งวงกลม"
            width={1800}
            height={1200}
            preload
            sizes="(max-width: 768px) 100vw, 600px"
            className="mt-4 aspect-[6/5] w-full object-cover object-[72%_50%] md:mt-0"
          />
        </div>
      </section>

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

        <section aria-labelledby="calculator">
          <h2 id="calculator" className="text-2xl font-bold">
            เปลี่ยนน้ำครั้งละกี่ลิตร
          </h2>
          <p className="mt-4 leading-relaxed text-pretty">
            ใส่ขนาดตู้เป็นลิตร หรือกว้าง ยาว สูง แล้วเครื่องคำนวณจะบอกจำนวนลิตรที่ควรเปลี่ยนต่อสัปดาห์
          </p>
          <Link href="/tools/water-change" className="button mt-5">
            เปิดเครื่องคำนวณ
          </Link>
        </section>
      </div>
    </>
  );
}
