import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumb } from "@/components/breadcrumb";
import { GearPick, SPEC_ONLY_LABEL } from "@/components/article-ui";
import { WaterChangeTool } from "@/components/water-change-tool";

const OG_DESC = "คำนวณปริมาณน้ำที่ควรเปลี่ยนต่อสัปดาห์สำหรับตู้ปลากัดจากขนาดตู้";

export const metadata: Metadata = {
  title: "เครื่องคำนวณเปลี่ยนน้ำตู้ปลากัด",
  description:
    "คำนวณปริมาณน้ำที่ควรเปลี่ยนต่อสัปดาห์สำหรับตู้ปลากัด (25–50% ของปริมาตร) จากขนาดตู้ ทำงานในเบราว์เซอร์ของคุณเอง ไม่เก็บข้อมูล",
  alternates: { canonical: "/tools/water-change" },
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "BettaHub",
    title: "เครื่องคำนวณเปลี่ยนน้ำตู้ปลากัด",
    description: OG_DESC,
    // ตั้ง images เอง — ลูกที่ตั้ง openGraph จะ "แทนที่" openGraph ของ root ทั้งก้อน (รวม images) ตาม shallow-merge ของ Next 16
    images: ["/images/hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "เครื่องคำนวณเปลี่ยนน้ำตู้ปลากัด",
    description: OG_DESC,
    images: ["/images/hero.jpg"],
  },
};

export default function WaterChangePage() {
  const base = getSiteUrl();
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "หน้าแรก", path: "/" },
          { name: "เครื่องคำนวณเปลี่ยนน้ำ", path: "/tools/water-change" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "เครื่องคำนวณเปลี่ยนน้ำตู้ปลากัด",
          url: `${base}/tools/water-change`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web",
          inLanguage: "th-TH",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "THB" },
        }}
      />
      <Breadcrumb current="เครื่องมือ" />
      <h1 className="mt-6 font-heading text-3xl leading-snug font-bold sm:text-[2.6rem]">
        เครื่องคำนวณเปลี่ยนน้ำ
      </h1>
      <p className="mt-4 text-lg leading-relaxed">
        ใส่ปริมาตรตู้เป็นลิตร หรือถ้าไม่รู้ว่าตู้จุน้ำเท่าไร ก็วัดขนาดตู้ (ยาว×กว้าง×สูง) เป็นนิ้วหรือเซนติเมตรได้
        แล้วดูว่าควรเปลี่ยนน้ำสัปดาห์ละประมาณเท่าไร
      </p>

      <div className="mt-8">
        <WaterChangeTool />
      </div>

      <section className="article-prose mt-12">
        <h2 id="how">ตัวเลขนี้มาจากไหน</h2>
        <p>
          25–50% ต่อสัปดาห์เป็นค่าที่เราเลือกใช้กับตู้เล็ก มากกว่าที่ RSPCA ออสเตรเลียแนะนำไว้{" "}
          <span className="whitespace-nowrap">10–25%</span>{" "}
          เพราะตู้เล็กสะสมของเสียเร็วกว่า ถ้ามีชุดตรวจแอมโมเนียให้เชื่อผลตรวจก่อนตัวเลขบนหน้านี้
          เหตุผลทั้งหมดอยู่ใน <Link href="/articles/betta-water#changes">เปลี่ยนน้ำเท่าไหร่ บ่อยแค่ไหน</Link>
        </p>
        <h2 id="gear">ของที่ใช้ตอนเปลี่ยนน้ำ</h2>
        <GearPick
          label={SPEC_ONLY_LABEL}
          name="สายดูดน้ำขนาดเล็ก และน้ำยา Seachem Prime"
          price="165 บาท และเริ่มที่ 215 บาท (ธันวาคม 2569)"
          links={[
            { label: "ดูสายดูดน้ำ", key: "siphon" },
            { label: "ดูน้ำยาปรับสภาพน้ำ", key: "water-conditioner" },
          ]}
          why="สายดูดเอาขี้ปลาออกจากก้นตู้พร้อมน้ำเก่า ส่วนน้ำยาใช้เมื่อไม่มีที่พักน้ำประปา 1–2 วัน"
          points={["น้ำยาใช้ตามปริมาณน้ำใหม่ที่เติม ฉลากให้ 5 มล. ต่อ 200 ลิตร เท่ากับ 0.25 มล. ต่อ 10 ลิตร"]}
        />
        <p>
          ยังไม่มีตู้ ดู <Link href="/articles/setup-betta-tank">วิธีจัดตู้ปลากัด</Link> หรือเลือกกรองที่{" "}
          <Link href="/articles/best-betta-filters">เครื่องกรองสำหรับตู้ปลากัด</Link>
        </p>
      </section>
    </div>
  );
}
