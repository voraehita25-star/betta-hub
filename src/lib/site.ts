export const SITE_NAME = "BettaHub";
// ผู้ดูแล/ผู้เขียนเว็บ (บุคคลคนเดียวตามจุดยืน honesty — ไม่ใช่องค์กร) ใช้ใน JSON-LD author/publisher
export const SITE_AUTHOR = "ผู้ดูแล BettaHub";

// อ่านโดเมนจาก env เพื่อแยก dev / preview / prod
// ลำดับความสำคัญ: ค่าที่ตั้งเองชัดเจน > โดเมน preview ของ Vercel > localhost (dev)
export function getSiteUrl(): string {
  // ตั้งค่าเองเสมอใน production จริง เช่น https://www.bettahub.com
  // ลำดับ fallback บน Vercel (สำคัญต่อ canonical/OG/sitemap):
  //   VERCEL_PROJECT_PRODUCTION_URL = โดเมน production ที่ "เสถียร" → ปลอดภัยใช้เป็น canonical ของ prod
  //   VERCEL_URL = โดเมนต่อ deployment ที่เปลี่ยนทุกครั้ง → ใช้ได้เฉพาะ preview (ห้ามเป็น canonical ของ prod
  //   ไม่งั้นจะเกิด duplicate-content ชี้ไป hostname ชั่วคราว)
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
  // ตัด trailing slash กัน `//` ซ้อนเวลาเอาไปต่อ path ใน sitemap/robots/JSON-LD
  return raw.replace(/\/+$/, "");
}

// ขนาดจริง (พิกเซล) ของรูปปกที่ใช้ใน OG/JSON-LD — ช่วยให้การ์ดแชร์ครอปถูก & ImageObject ผ่าน validation
// (อัปเดตเมื่อเปลี่ยนไฟล์รูป — เลขนี้คือขนาดจริงของไฟล์ใน public/images)
const IMAGE_DIMS: Record<string, { w: number; h: number }> = {
  "/images/hero.jpg": { w: 1800, h: 1200 },
  "/images/tank.jpg": { w: 1100, h: 733 },
  "/images/betta-red.jpg": { w: 1100, h: 880 },
  "/images/care.jpg": { w: 1100, h: 731 },
  "/images/filter.jpg": { w: 1100, h: 732 },
  "/images/photos/at-surface.jpg": { w: 1200, h: 900 },
  "/images/photos/clamped-fins.jpg": { w: 838, h: 558 },
  "/images/photos/imbellis-male.jpg": { w: 1200, h: 900 },
  "/images/photos/smaragdina-pair.jpg": { w: 598, h: 398 },
  "/images/photos/simplex-male.jpg": { w: 1200, h: 595 },
  "/images/photos/rice-field.jpg": { w: 1200, h: 800 },
  "/images/photos/breeding-farm.jpg": { w: 1200, h: 900 },
  "/images/photos/spawning.jpg": { w: 1200, h: 960 },
  "/images/photos/male-bubble-nest.jpg": { w: 1200, h: 900 },
  "/images/photos/fry-bubble-nest.jpg": { w: 1200, h: 900 },
  "/images/photos/female-stripes.jpg": { w: 800, h: 600 },
  "/images/photos/velvet.jpg": { w: 1200, h: 900 },
  "/images/photos/white-spot.jpg": { w: 640, h: 457 },
  "/images/photos/filter-damage.jpg": { w: 1200, h: 912 },
  "/images/photos/eating.jpg": { w: 1200, h: 793 },
  "/images/photos/dried-bloodworms.jpg": { w: 1001, h: 1000 },
  "/images/photos/marble-plakat.jpg": { w: 603, h: 573 },
  "/images/photos/gravel-siphon.jpg": { w: 975, h: 1200 },
};

/** ขนาดจริงของรูป (ถ้ารู้) สำหรับใส่ใน og:image / schema.org ImageObject */
export function imageDims(path: string): { w: number; h: number } | undefined {
  return IMAGE_DIMS[path];
}

export const TH_MONTHS = [
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
];

/** พ.ศ. = ค.ศ. + 543 */
const BUDDHIST_ERA_OFFSET = 543;

export const toBuddhistYear = (year: number): number => year + BUDDHIST_ERA_OFFSET;

/** แปลงวันที่ ISO (YYYY-MM-DD) เป็นรูปแบบไทย เช่น "18 มิถุนายน 2569" ให้ตรงกับปี พ.ศ. ในเนื้อหา */
export function formatThaiDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  // fail-safe: ถ้า input ว่าง/เพี้ยน คืน iso ดิบแทนการ emit "undefined NaN" (กันวันที่จาก CMS ในอนาคต)
  if (!y || !m || !d || m < 1 || m > 12) return iso;
  const month = TH_MONTHS[m - 1] ?? "";
  return `${d} ${month} ${toBuddhistYear(y)}`;
}
