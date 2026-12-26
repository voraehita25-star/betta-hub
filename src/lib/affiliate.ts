// ทะเบียนลิงก์พันธมิตร (affiliate) กลาง — แก้/วางลิงก์ที่นี่ "ที่เดียว"
// GearPick ทุกตัวในบทความที่อ้าง key เดียวกันจะดึงลิงก์นี้ไปใช้อัตโนมัติ
//
// วิธีเอาลิงก์จริงมาใส่ (ต้องเป็นลิงก์จากบัญชี Shopee Affiliate ของคุณเอง คอมมิชชันถึงจะเข้าคุณ):
//   1) สมัคร/ล็อกอิน affiliate.shopee.co.th แล้วให้ผ่านการอนุมัติ
//   2) เปิดหน้าสินค้าที่คุณเลือก → ใช้ "Generate Link" (หรือส่วนขยาย/แชร์ในแอป) สร้างลิงก์ติดตาม
//   3) ตอน generate ตั้ง sub-id เป็นชื่อ key ด้านล่าง (เช่น "sponge-filter") เพื่อดูในรายงานว่าปุ่มไหนคอนเวิร์ต
//   4) วางลิงก์ที่ได้ลงในช่อง url ของ key นั้น
//
// ปล่อย url เป็น undefined ไว้ก่อนได้ — GearPick จะขึ้นสถานะ "กำลังคัดรุ่นที่แนะนำ" ให้เองอย่างซื่อสัตย์
// ของที่คัดจากสเปกและหน้าร้านโดยยังไม่ได้ลองใช้ ต้องบอกไว้ในการ์ด (label="คัดจากสเปก ยังไม่ได้ลองใช้")

import type { ProductImage } from "@/components/product-gallery";

export type AffiliatePick = {
  /** ป้ายอ้างอิงภายในว่า key นี้คือสินค้าอะไร — ไม่ถูกแสดงผล (ข้อความจริงมาจาก GearPick ในบทความ) */
  name: string;
  /** ลิงก์ affiliate จริงของคุณ — undefined = ยังไม่เปิดใช้ (GearPick จะขึ้น "กำลังคัดรุ่น") */
  url?: string;
  /** รูปจากหน้าร้านของสินค้านี้ — GearPick ใช้เมื่อการ์ดไม่ได้ส่งรูปมาเอง */
  images?: ProductImage[];
};

export const AFFILIATE: Record<string, AffiliatePick> = {
  // หมายเหตุ: key คงไว้เป็น "betta-tank-5l" เพราะใช้เป็น Shopee sub-id ในรายงานคอนเวอร์ชันแล้ว
  // (เปลี่ยนชื่อจะทำให้สถิติเดิมขาดช่วง) — สินค้าจริงคือตู้นาโน ~8.4 ลิตร (26×17×19 ซม.)
  "betta-tank-5l": {
    name: "ตู้ปลานาโนหน้าโค้ง 10 นิ้ว",
    url: "https://s.shopee.co.th/AKYRoRebrK",
  },
  "sponge-filter": {
    name: "กรองฟองน้ำ XINYOU (XY Series)",
    url: "https://s.shopee.co.th/2qSQoykSLY",
  },
  "air-pump": {
    name: "ปั๊มลม SOBO SB-348 (2 ทาง ปรับแรงได้)",
    url: "https://s.shopee.co.th/7AbPz7Mpou",
  },
  "air-line": {
    name: "สายซิลิโคน AQUAPRO Master Series (4/6 มม.)",
    url: "https://s.shopee.co.th/Ll5sXObDi",
  },
  "betta-pellets": {
    name: "Hikari Betta Bio-Gold (อาหารปลากัดพรีเมียมจากญี่ปุ่น)",
    url: "https://s.shopee.co.th/4AxoN6pHzK",
  },
  // sub-id ในรายงาน Shopee รับแค่ a-z 0-9 key ด้านล่างจึงตรงกับ sub-id ที่ตัดขีดออก (เช่น waterconditioner)
  "tank-12-inch": {
    name: "ตู้นาโนหน้าโค้ง Crystal Clear 12 นิ้ว (30×19×21 ซม.)",
    url: "https://s.shopee.co.th/1gLF9yb60t",
    images: [
      { src: "/images/products/nano-tank-12inch.jpg", alt: "ตู้นาโนกระจกใสหน้าโค้ง Crystal Clear ขนาด 12 นิ้ว", label: "ตู้" },
    ],
  },
  "water-conditioner": {
    name: "Seachem Prime (น้ำยาปรับสภาพน้ำ)",
    url: "https://s.shopee.co.th/8AYitYI8Tn",
    images: [
      { src: "/images/products/seachem-prime.jpg", alt: "น้ำยาปรับสภาพน้ำ Seachem Prime เรียงจากขวดเล็กไปใหญ่", label: "น้ำยา" },
    ],
  },
  "ammonia-test": {
    name: "ชุดตรวจแอมโมเนีย AQUA PRO",
    url: "https://s.shopee.co.th/3VmtLR5y9z",
    images: [
      { src: "/images/products/ammonia-test-aqua-pro.jpg", alt: "กล่องชุดตรวจแอมโมเนีย AQUA PRO ช่วง 0–10 ppm ตรวจได้ 150 ครั้ง", label: "ชุดตรวจ" },
    ],
  },
  thermometer: {
    name: "เทอร์โมมิเตอร์ดิจิทัลสายจุ่ม All About Pet",
    url: "https://s.shopee.co.th/AUwdgDzpjd",
    images: [
      { src: "/images/products/thermometer-all-about-pet.jpg", alt: "เทอร์โมมิเตอร์ดิจิทัลสีดำพร้อมสายเซ็นเซอร์สำหรับจุ่มน้ำ", label: "เทอร์โมมิเตอร์" },
    ],
  },
  "check-valve": {
    name: "เช็ควาล์วพลาสติก สาย 4 มม. (10 ตัว)",
    url: "https://s.shopee.co.th/1W1oxWati0",
    images: [
      { src: "/images/products/check-valve-4mm.jpg", alt: "เช็ควาล์วพลาสติกสองตัว ยาว 5.4 ซม. หัวต่อ 4 มม.", label: "เช็ควาล์ว" },
    ],
  },
  siphon: {
    name: "สายดูดน้ำแบบบีบ ขนาดเล็ก 8 มม.",
    url: "https://s.shopee.co.th/70MlVchnDm",
    images: [
      { src: "/images/products/siphon-8mm-type-b.jpg", alt: "สายดูดน้ำแบบบีบ แบบ B ท่อสองท่อน พร้อมที่หนีบขอบตู้", label: "สายดูดน้ำ" },
    ],
  },
};

// Build-time guard: ลิงก์ทุกตัวต้องเป็น https:// (กัน mixed-content / javascript:/ data: ที่อาจหลุดมา)
// โมดูลนี้ถูก import จาก Server Components ตอน prerender → ลิงก์ผิดจะทำให้ next build fail ทันที
for (const [key, pick] of Object.entries(AFFILIATE)) {
  if (pick.url && !pick.url.startsWith("https://")) {
    throw new Error(`AFFILIATE["${key}"].url ต้องขึ้นต้นด้วย https:// (พบ: ${pick.url})`);
  }
}

/** ดึงลิงก์ affiliate จริงตาม key — undefined ถ้ายังไม่ได้ตั้งหรือไม่มี key นี้ */
export function affiliateHref(key: string): string | undefined {
  return AFFILIATE[key]?.url;
}
