/** ภาพที่สัญญาอนุญาตกำหนดให้ระบุที่มา — แสดงใต้ภาพทุกครั้งที่ใช้ */
export type PhotoCredit = {
  author: string;
  license: string;
  licenseUrl?: string;
};

const CC_BY_SA_4 = {
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  "/images/breeds/veiltail.jpg": { author: "Saptak Mandal, Wikimedia Commons", ...CC_BY_SA_4 },
  "/images/breeds/plakat.jpg": { author: "Eduardoblas, Wikimedia Commons", ...CC_BY_SA_4 },
  "/images/breeds/halfmoon.jpg": {
    author: "Faris Algosaibi, Wikimedia Commons",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  "/images/breeds/doubletail.jpg": {
    author: "Pharaoh Hound, Wikimedia Commons",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  "/images/breeds/crowntail.jpg": {
    author: "DefenderRegina, Wikimedia Commons",
    license: "สาธารณสมบัติ",
  },
  "/images/breeds/dumbo.jpg": { author: "Pexels", license: "Pexels License" },
};

/** เครดิตของภาพ (ถ้าต้องระบุ) */
export function photoCredit(path: string): PhotoCredit | undefined {
  return PHOTO_CREDITS[path];
}
