import Link from "next/link";

/** breadcrumb "หน้าแรก / (หน้ารวม) / <current>" — ใช้ร่วมในหน้า article, เครื่องมือ และ privacy */
export function Breadcrumb({
  current,
  parent,
}: {
  current: string;
  parent?: { label: string; href: string };
}) {
  return (
    <nav aria-label="ตำแหน่งในเว็บ" className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
      <Link href="/" className="hover:text-link hover:underline">
        หน้าแรก
      </Link>
      <span aria-hidden>/</span>
      {parent && (
        <>
          <Link href={parent.href} className="hover:text-link hover:underline">
            {parent.label}
          </Link>
          <span aria-hidden>/</span>
        </>
      )}
      <span>{current}</span>
    </nav>
  );
}
