import Link from "next/link";
import { keepWords } from "@/components/keep-words";
import { articles } from "@/lib/content";

// Server Component — render อยู่ใน root layout จึงได้ header/footer/ฟอนต์/ธีมมาเอง
// และยังรับ URL ที่ไม่ตรง route ใดๆ ของทั้งเว็บด้วย
export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <p className="text-muted-foreground">404</p>
      <h1 className="mt-1 text-3xl leading-snug font-bold sm:text-[2.6rem]">ไม่พบหน้านี้</h1>
      <p className="mt-4 text-lg leading-relaxed">
        หน้าที่คุณเปิดอาจถูกย้าย เปลี่ยนชื่อ หรือพิมพ์ที่อยู่ผิด เลือกอ่านจากรายการนี้แทนได้
      </p>
      <ul className="mt-6 space-y-2.5">
        {articles
          .filter((a) => a.available)
          .map((a) => (
            <li key={a.slug}>
              <Link href={`/articles/${a.slug}`} className="link">
                {keepWords(a.title)}
              </Link>
            </li>
          ))}
      </ul>
      <Link href="/" className="button mt-8">
        กลับหน้าแรก
      </Link>
    </section>
  );
}
