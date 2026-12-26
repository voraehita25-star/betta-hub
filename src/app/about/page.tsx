import type { Metadata } from "next";
import Link from "next/link";
import { aboutJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { SITE_AUTHOR } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumb } from "@/components/breadcrumb";

const OG_DESC =
  "เว็บข้อมูลเรื่องปลากัดที่คนเลี้ยงปลาคนเดียวทำเป็นงานอดิเรก ทุกหน้าบอกแหล่งอ้างอิง อ่านฟรี";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา",
  description:
    "BettaHub คือเว็บข้อมูลเรื่องปลากัดที่คนเลี้ยงปลาคนเดียวทำเป็นงานอดิเรก ดูว่าเราหาข้อมูลจากไหน เลือกสินค้ามาแนะนำอย่างไร และได้เงินจากลิงก์พันธมิตรอย่างไร",
  alternates: {
    canonical: "/about",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "BettaHub",
    title: "เกี่ยวกับ BettaHub",
    description: OG_DESC,
    images: ["/og-default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "เกี่ยวกับ BettaHub",
    description: OG_DESC,
    images: ["/og-default.png"],
  },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <JsonLd data={aboutJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "หน้าแรก", path: "/" },
          { name: "เกี่ยวกับเรา", path: "/about" },
        ])}
      />

      <Breadcrumb current="เกี่ยวกับเรา" />
      <h1 className="mt-6 font-heading text-3xl leading-snug font-bold sm:text-[2.6rem]">
        เกี่ยวกับ BettaHub
      </h1>

      <div className="article-prose mt-6">
        <p>
          BettaHub เป็นเว็บข้อมูลเรื่องปลากัดที่ดูแลโดยคนเลี้ยงปลาคนเดียวเป็นงานอดิเรก ไม่ใช่บริษัทหรือองค์กร
          เริ่มจากตอนหัดเลี้ยงใหม่ๆ แล้วพบว่าข้อมูลภาษาไทยที่ครบและตรวจสอบที่มาได้หายากกว่าที่คิด
        </p>
        <p>
          ผู้ดูแลเว็บใช้นามแฝงว่า <strong>{SITE_AUTHOR}</strong> ตามชื่อฟองที่ปลากัดตัวผู้ก่อไว้ที่ผิวน้ำเพื่อเก็บไข่
        </p>

        <h2>ข้อมูลมาจากไหน</h2>
        <ul>
          <li>
            อ้างอิงงานวิจัย หน่วยงานราชการ มหาวิทยาลัย และองค์กรสัตวแพทย์ก่อน
            ใช้เว็บคนเลี้ยงปลาหรือร้านค้าเฉพาะเรื่องที่แหล่งกลุ่มแรกไม่มี
          </li>
          <li>เลขในวงเล็บเหลี่ยมในเนื้อหาชี้ไปที่แหล่งอ้างอิงท้ายหน้า กดไปอ่านต้นทางเองได้</li>
          <li>ถ้าแหล่งข้อมูลพูดไม่ตรงกัน เราบอกว่าไม่ตรงกัน ไม่เลือกมาข้างเดียว</li>
          <li>เราไม่ใช่สัตวแพทย์ หน้าเรื่องโรคใช้ดูแลเบื้องต้นและช่วยตัดสินใจว่าเมื่อไหร่ควรพาปลาไปตรวจ</li>
        </ul>

        <h2>สินค้าที่แนะนำ</h2>
        <p>
          ปุ่มดูราคาในเว็บเป็นลิงก์พันธมิตรของ Shopee ถ้าคุณกดแล้วสั่งซื้อ เราอาจได้ค่าคอมมิชชันโดยที่คุณไม่ต้องจ่ายเพิ่ม
          อ่านรายละเอียดใน{" "}
          <Link href="/privacy#affiliate">นโยบายความเป็นส่วนตัว</Link>
        </p>
        <p>
          เราเลือกจากสเปกที่เข้ากับปลากัดตามแหล่งอ้างอิงในบทความ เช่น ขนาดตู้ แรงน้ำ และช่วงอุณหภูมิ
          ถ้าของชิ้นไหนมีข้อจำกัด เราเขียนไว้ในการ์ดของชิ้นนั้น
          ราคาที่เขียนไว้เป็นราคาวันที่บันทึก ให้ดูราคาล่าสุดที่หน้าร้าน ส่วนรูปสินค้ามาจากหน้าร้านของแต่ละชิ้น
        </p>

        <h2>ความเป็นส่วนตัว</h2>
        <p>
          เว็บนี้ไม่มีระบบสมาชิกและไม่ขออีเมล อ่านว่าเก็บข้อมูลอะไรบ้างได้ที่{" "}
          <Link href="/privacy">นโยบายความเป็นส่วนตัว</Link>
        </p>
      </div>
    </article>
  );
}
