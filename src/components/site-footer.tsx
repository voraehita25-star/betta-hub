import Link from "next/link";
import { toBuddhistYear } from "@/lib/site";

const LINKS = [
  { label: "บทความทั้งหมด", href: "/articles" },
  { label: "เครื่องคำนวณเปลี่ยนน้ำ", href: "/tools/water-change" },
  { label: "เกี่ยวกับเรา", href: "/about" },
  { label: "นโยบายความเป็นส่วนตัว", href: "/privacy" },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <nav aria-label="ลิงก์ท้ายเว็บ">
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-6 max-w-[44rem] text-sm leading-relaxed text-muted-foreground">
          ปุ่มดูราคาในเว็บนี้เป็นลิงก์พันธมิตร (affiliate) ของ Shopee ถ้าคุณกดแล้วสั่งซื้อ
          เราอาจได้ค่าคอมมิชชันโดยที่คุณไม่ต้องจ่ายเพิ่ม
        </p>
        <p className="mt-2 max-w-[44rem] text-sm leading-relaxed text-muted-foreground">
          ข้อมูลโรคและการรักษาใช้ประกอบการดูแลเบื้องต้น ไม่แทนการตรวจโดยสัตวแพทย์
        </p>
        <p className="mt-6 text-sm text-muted-foreground">© {toBuddhistYear(new Date().getFullYear())} BettaHub</p>
      </div>
    </footer>
  );
}
