import Link from "next/link";
import { useId } from "react";
import { AFFILIATE, affiliateHref } from "@/lib/affiliate";
import { keepWords } from "@/components/keep-words";
import { ProductGallery, type ProductImage } from "@/components/product-gallery";
import { ReportLink } from "@/components/report-link";

// ปล่อยเฉพาะลิงก์ https:// — guard เดียวกับ registry แต่ครอบ prop href/links ที่ส่งตรง (กัน javascript:/data:/mixed-content)
const safeHref = (u: string | undefined): string | undefined =>
  u && u.startsWith("https://") ? u : undefined;

/** ป้ายของการ์ดสินค้าที่คัดจากสเปกและข้อมูลหน้าร้านเท่านั้น */
export const SPEC_ONLY_LABEL = "คัดจากสเปก ยังไม่ได้ลองใช้";

/** กล่องเน้นข้อความ — tone "tip" (เกร็ดที่ช่วยให้ง่ายขึ้น) หรือ "warn" (ทำพลาดแล้วปลาเจ็บหรือตาย) */
export function Callout({
  tone = "tip",
  title,
  children,
}: {
  tone?: "tip" | "warn";
  title: string;
  children: React.ReactNode;
}) {
  const isWarning = tone === "warn";
  return (
    <div
      className={`my-7 flow-root max-w-[44rem] rounded-sm px-5 py-4 ${isWarning ? "bg-warn-surface" : "bg-surface"}`}
    >
      <p>
        <strong className={isWarning ? "text-destructive" : undefined}>{title}</strong>
        <br />
        {children}
      </p>
    </div>
  );
}

/**
 * กล่องแนะนำอุปกรณ์ — ใช้รูปและราคาจริงจากหน้าร้าน ไม่มีดาวหรือรีวิวปลอม
 * price = ช่วงราคาตลาดจริง (ทางเลือก), href = ลิงก์พันธมิตรจริง (ถ้ายังไม่มีจะขึ้นว่ากำลังคัดรุ่น)
 */
export function GearPick({
  label = "ของแนะนำ",
  name,
  price,
  why,
  points,
  href,
  affiliateKey,
  image,
  imageAlt,
  images,
  links,
}: {
  label?: string;
  name: string;
  price?: string;
  why: string;
  points?: string[];
  href?: string;
  /** อ้างลิงก์จาก src/lib/affiliate.ts; ถ้ายังไม่ตั้งลิงก์ GearPick จะขึ้น "กำลังคัดรุ่น" ให้เอง */
  affiliateKey?: string;
  /** รูปสินค้าจริงรูปเดียว (ทางเลือก) — แสดงเป็นทัมบ์เนลด้านซ้ายของการ์ด */
  image?: string;
  imageAlt?: string;
  /** หลายรูป (ทางเลือก) — แสดงเป็นแกลเลอรี interactive สลับดูได้; มาก่อน image ถ้ามีทั้งคู่ */
  images?: ProductImage[];
  /** หลายปุ่มลิงก์ (ทางเลือก) เช่น กรอง + ปั๊มลม — ปุ่มแรกเป็นปุ่มหลัก ที่เหลือเป็นปุ่มรอง */
  links?: { label: string; key?: string; href?: string }[];
}) {
  const headingId = useId();
  // ลำดับความสำคัญ: href ที่ส่งตรง > ลิงก์จาก registry ตาม affiliateKey (กรองให้เหลือเฉพาะ https://)
  const resolvedHref = safeHref(href ?? (affiliateKey ? affiliateHref(affiliateKey) : undefined));
  const productKeys = links?.flatMap((link) => link.key ?? []) ?? (affiliateKey ? [affiliateKey] : []);
  // รวมรูปให้อยู่รูปแบบเดียว เพื่อให้ผ่าน ProductGallery ทั้งหมด → ได้ lightbox เหมือนกัน
  // การ์ดที่ไม่ได้ส่งรูปมาเองใช้รูปหน้าร้านจาก registry
  const galleryImages: ProductImage[] =
    images ??
    (image
      ? [{ src: image, alt: imageAlt ?? name }]
      : productKeys.flatMap((key) => AFFILIATE[key]?.images ?? []));
  // รายการปุ่มลิงก์: ใช้ links ถ้าส่งมา ไม่งั้นใช้ลิงก์เดี่ยวจาก href/affiliateKey
  const ctas = (
    links && links.length > 0
      ? links.map((l) => ({ label: l.label, href: safeHref(l.href ?? (l.key ? affiliateHref(l.key) : undefined)) }))
      : resolvedHref
        ? [{ label: "ดูราคาที่ Shopee", href: resolvedHref }]
        : []
  ).filter((c): c is { label: string; href: string } => !!c.href);
  return (
    <aside
      aria-labelledby={headingId}
      className="my-8 flow-root max-w-[44rem] border border-border p-5 leading-relaxed"
    >
      <div className={galleryImages.length > 0 ? "flex flex-col gap-5 sm:flex-row sm:items-start" : undefined}>
        {galleryImages.length > 0 && (
          <div className="w-32 shrink-0">
            <ProductGallery images={galleryImages} />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-sm text-muted-foreground">{label}</p>
          <p id={headingId} className="font-heading text-lg leading-snug font-semibold">
            {keepWords(name)}
          </p>
          {price && <p className="mt-0.5 font-semibold">{keepWords(price)}</p>}
          <p className="mt-2 text-base">{keepWords(why)}</p>
          {points && points.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-base marker:text-muted-foreground">
              {points.map((point) => (
                <li key={point}>{keepWords(point)}</li>
              ))}
            </ul>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            {ctas.length > 0 ? (
              <>
                {ctas.map((cta, index) => (
                  <a
                    key={cta.href}
                    href={cta.href}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className={`inline-flex items-center rounded-sm border border-betta px-4 py-2 text-base font-semibold ${
                      index === 0
                        ? "bg-betta text-betta-foreground hover:bg-foreground hover:border-foreground"
                        : "text-betta hover:bg-betta hover:text-betta-foreground"
                    }`}
                  >
                    {cta.label}
                  </a>
                ))}
                <Link
                  href="/privacy#affiliate"
                  className="text-sm text-muted-foreground underline underline-offset-4 hover:text-link"
                >
                  ลิงก์พันธมิตร
                </Link>
                <ReportLink productName={name} />
              </>
            ) : (
              <span className="text-sm text-muted-foreground">
                กำลังคัดรุ่นที่แนะนำ ยังไม่มีลิงก์
              </span>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
