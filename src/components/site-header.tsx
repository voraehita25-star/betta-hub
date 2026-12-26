"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FishMark } from "@/components/fish-mark";

const NAV = [
  { label: "ปลากัดไทย", href: "/articles/betta-splendens" },
  { label: "สายพันธุ์", href: "/articles/betta-types" },
  { label: "จัดตู้", href: "/articles/setup-betta-tank" },
  { label: "น้ำ", href: "/articles/betta-water" },
  { label: "อาหาร", href: "/articles/feeding-betta" },
  { label: "โรค", href: "/articles/betta-diseases" },
  { label: "เพาะพันธุ์", href: "/articles/betta-breeding" },
  { label: "บทความทั้งหมด", href: "/articles" },
];

// ปิดเมนู <details> หลังคลิกลิงก์ (เมื่อมี JS) — ถ้าไม่มี JS การนำทางจะรีโหลดหน้า แล้ว <details> รีเซ็ตเป็นปิดเอง
function closeMenu(e: MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.closest("details")?.removeAttribute("open");
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="relative border-b border-border">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <FishMark className="h-6 w-9 text-betta" />
          <span className="font-heading text-xl font-bold">BettaHub</span>
        </Link>

        <nav aria-label="เมนูหลัก" className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="font-heading text-[0.97rem] font-semibold underline-offset-8 hover:text-link hover:underline aria-[current=page]:underline aria-[current=page]:decoration-betta aria-[current=page]:decoration-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu — ใช้ <details> เพื่อให้เปิดได้แม้ไม่มี JS */}
        <details className="lg:hidden">
          <summary className="flex h-11 cursor-pointer list-none items-center font-heading font-semibold [&::-webkit-details-marker]:hidden">
            เมนู
          </summary>
          <nav
            aria-label="เมนูหลัก"
            className="absolute inset-x-0 top-full z-50 border-b border-border bg-background px-5 py-3 shadow-lg sm:px-8"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block py-2.5 font-heading text-lg font-semibold aria-[current=page]:text-betta"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
