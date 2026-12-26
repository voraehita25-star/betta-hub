import { photoCredit } from "@/lib/photo-credits";

/** บรรทัดเครดิตใต้ภาพ — ไม่แสดงอะไรถ้าภาพนั้นไม่ต้องระบุที่มา */
export function PhotoCredit({ src }: { src: string }) {
  const credit = photoCredit(src);
  if (!credit) return null;
  return (
    <span className="block text-xs text-muted-foreground">
      ภาพ:{" "}
      {credit.sourceUrl ? (
        <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">
          {credit.author}
        </a>
      ) : (
        credit.author
      )}
      ,{" "}
      {credit.licenseUrl ? (
        <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">
          {credit.license}
        </a>
      ) : (
        credit.license
      )}
    </span>
  );
}
