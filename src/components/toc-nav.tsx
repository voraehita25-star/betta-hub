"use client";

import { useEffect, useState } from "react";

export type TocItem = { label: string; id: string };

/**
 * สารบัญแบบ scrollspy — ไฮไลต์หัวข้อที่กำลังอ่านอยู่ตามตำแหน่งเลื่อน
 * เฝ้าดู <h2 id> ในหน้าด้วย IntersectionObserver แล้วเลือกหัวข้อบนสุดที่อยู่ในโซนอ่าน
 * ลิงก์ทั้งหมดยังคลิกข้ามไปยัง id ได้ตามปกติแม้ไม่มี JS
 */
export function TocNav({ items }: { items: readonly TocItem[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const headings = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // โซนอ่าน: จากขอบบนจอลงมา 35%
      { rootMargin: "0px 0px -65% 0px", threshold: 0 },
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [items]);

  return (
    <ol className="space-y-2 text-[0.95rem] leading-snug">
      {items.map((it) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            aria-current={active === it.id ? "true" : undefined}
            className="block text-balance text-muted-foreground hover:text-link hover:underline aria-[current=true]:font-semibold aria-[current=true]:text-foreground"
          >
            {it.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
