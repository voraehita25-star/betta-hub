import type { Metadata } from "next";
import { SITE_NAME, imageDims } from "@/lib/site";

/** หมวดของสารบัญ เรียงตามลำดับที่แสดงบนหน้าแรก หน้าบทความทั้งหมด และ footer */
export const CATEGORIES = [
  "รู้จักปลากัด",
  "ตู้และน้ำ",
  "อาหารและงบ",
  "สุขภาพ",
  "เพาะพันธุ์",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Article = {
  slug: string;
  category: Category;
  title: string;
  excerpt: string;
  image: string;
  /** ข้อความบรรยายรูปปก ให้ตรงกับภาพจริง */
  imageAlt: string;
  readMin: number;
  date: string;
  /** วันที่แก้ไขล่าสุด (YYYY-MM-DD) — ใส่เมื่อแก้เนื้อหาบทความเดิม เพื่อให้ dateModified ใน JSON-LD สดจริง; ไม่ใส่ = ใช้ date */
  updated?: string;
  author: string;
  /** slug ของหน้าที่ควรอ่านต่อ — แสดงท้ายบทความ */
  related: readonly string[];
  /** true = มีหน้าบทความจริงให้คลิกอ่าน */
  available: boolean;
};

export const articles: Article[] = [
  {
    slug: "betta-splendens",
    category: "รู้จักปลากัด",
    title: "ปลากัดไทย (Betta splendens) ประวัติ ชีววิทยา และถิ่นกำเนิด",
    excerpt:
      "ปลากัดบ้านมาจากปลาป่าชนิดไหน หายใจจากอากาศได้อย่างไร อยู่ในธรรมชาติแบบไหน และกลายเป็นสัตว์น้ำประจำชาติเมื่อไหร่",
    image: "/images/hero.jpg",
    imageAlt: "ปลากัดเลี้ยงสีแดงครีบยาว หางแผ่เป็นครึ่งวงกลม",
    readMin: 9,
    date: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["wild-bettas", "betta-types", "betta-breeding"],
    available: true,
  },
  {
    slug: "wild-bettas",
    category: "รู้จักปลากัด",
    title: "ปลากัดป่าของไทย มีกี่ชนิด ดูอย่างไร",
    excerpt:
      "ปลากัดภาคกลาง ภาคใต้ อีสาน มหาชัย และบางคล้า ต่างกันที่แก้ม เกล็ด และหาง พร้อมถิ่นที่พบและสถานะการอนุรักษ์",
    image: "/images/photos/imbellis-male.jpg",
    imageAlt: "ปลากัดภาคใต้ (Betta imbellis) ตัวผู้ หางมีเสี้ยวแดงที่ขอบ",
    readMin: 8,
    date: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["betta-splendens", "betta-types", "betta-breeding"],
    available: true,
  },
  {
    slug: "betta-water",
    category: "ตู้และน้ำ",
    title: "คุณภาพน้ำสำหรับปลากัด แอมโมเนีย คลอรีน pH และอุณหภูมิ",
    excerpt:
      "ของเสียในตู้เปลี่ยนรูปอย่างไร ตู้ใหม่ต้องรอนานแค่ไหน น้ำประปาต้องพักหรือใส่น้ำยา และค่าไหนที่ควรรีบเปลี่ยนน้ำ",
    image: "/images/photos/at-surface.jpg",
    imageAlt: "ปลากัดสีน้ำเงินชิดผิวน้ำ จุดที่มันขึ้นมาฮุบอากาศ",
    readMin: 13,
    date: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["setup-betta-tank", "best-betta-filters", "betta-diseases"],
    available: true,
  },
  {
    slug: "betta-diseases",
    category: "สุขภาพ",
    title: "โรคปลากัดที่พบบ่อย อาการ สาเหตุ และการดูแล",
    excerpt:
      "จุดขาว สนิม ครีบเปื่อย ท้องมาน ถุงลม และวัณโรคปลา ดูจากอาการอะไร ทำอะไรเองได้ และอะไรที่ต้องให้สัตวแพทย์ตรวจ",
    image: "/images/photos/velvet.jpg",
    imageAlt: "ปลากัดเป็นโรคสนิมขั้นหนัก ผงสีทองเกาะทั่วหัวและลำตัว",
    readMin: 14,
    date: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["betta-not-eating", "betta-water", "feeding-betta"],
    available: true,
  },
  {
    slug: "betta-breeding",
    category: "เพาะพันธุ์",
    title: "การเพาะพันธุ์ปลากัด ตั้งแต่เทียบคู่จนแยกลูกปลา",
    excerpt:
      "เลือกพ่อแม่พันธุ์ เตรียมบ่อเพาะ หวอดและการรัด อาหารลูกปลาตามอายุ และเรื่องที่ต้องคิดก่อนมีลูกปลาหลายร้อยตัว",
    image: "/images/photos/spawning.jpg",
    imageAlt: "ปลากัดตัวผู้รัดตัวเมียใต้หวอดตอนวางไข่",
    readMin: 10,
    date: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["betta-types", "betta-splendens", "betta-water"],
    available: true,
  },
  {
    slug: "setup-betta-tank",
    category: "ตู้และน้ำ",
    title: "จัดตู้ปลากัด ควรใช้ตู้ขนาดเท่าไหร่ ต้องมีอะไรบ้าง",
    excerpt:
      "ตู้กี่ลิตรถึงจะพอ ต้องมีกรองไหม ต้องซื้ออะไรบ้าง ไล่ให้ดูทีละอย่างตั้งแต่เลือกตู้ เตรียมน้ำ ไปจนถึงเรื่องที่ห้ามทำ",
    image: "/images/tank.jpg",
    imageAlt: "ปลากัดสีม่วงครีบยาวในตู้กระจกทรงสี่เหลี่ยมปูกรวดสีอ่อน",
    readMin: 9,
    date: "2026-06-18",
    updated: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["betta-water", "best-betta-filters", "betta-budget"],
    available: true,
  },
  {
    slug: "betta-types",
    category: "รู้จักปลากัด",
    title: "สายพันธุ์ปลากัด ทรงหาง สี และวิธีเลือกตัวที่แข็งแรง",
    excerpt:
      "ปลากัดจีน ฮาล์ฟมูน คราวน์เทล ปลากัดหม้อ หางคู่ และหูช้าง ต่างกันตรงไหน สีคอยกับกาแล็กซีคืออะไร และดูอะไรก่อนซื้อ",
    image: "/images/betta-red.jpg",
    imageAlt: "ปลากัดสีแดงอมส้มครีบยาว",
    readMin: 11,
    date: "2026-06-20",
    updated: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["betta-splendens", "wild-bettas", "betta-breeding"],
    available: true,
  },
  {
    slug: "best-betta-filters",
    category: "ตู้และน้ำ",
    title: "เครื่องกรองสำหรับตู้ปลากัด แบบไหนดี",
    excerpt:
      "ปลากัดไม่ชอบน้ำแรง เทียบกรองฟองน้ำ กรองแขวน และกรองในตู้ ของที่ต้องซื้อพร้อมราคา และวิธีทำให้กรองที่มีอยู่เบาลง",
    image: "/images/photos/filter-damage.jpg",
    imageAlt: "ปลากัดที่ครีบขาดเพราะโดนเครื่องกรอง กำลังพักฟื้น",
    readMin: 6,
    date: "2026-06-12",
    updated: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["sponge-filter-setup", "betta-water", "setup-betta-tank"],
    available: true,
  },
  {
    slug: "feeding-betta",
    category: "อาหารและงบ",
    title: "การให้อาหารปลากัด กินอะไร ให้วันละเท่าไหร่",
    excerpt:
      "อาหารแต่ละแบบต่างกันอย่างไร ให้กี่เม็ด กี่มื้อ ไปเที่ยวหลายวันทำอย่างไร และทำอะไรก่อนเมื่อท้องป่อง",
    image: "/images/photos/eating.jpg",
    imageAlt: "ปลากัดสีฟ้าว่ายขึ้นหาอาหารที่ลอยอยู่",
    readMin: 6,
    date: "2026-06-05",
    updated: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["betta-not-eating", "betta-water", "betta-budget"],
    available: true,
  },
  {
    slug: "betta-budget",
    category: "อาหารและงบ",
    title: "เลี้ยงปลากัดใช้งบเท่าไหร่ ราคาอุปกรณ์ทีละชิ้น",
    excerpt:
      "รวมราคาของที่ต้องซื้อทีละชิ้น ชุดไม่มีกรองกับชุดมีกรองต่างกันเท่าไหร่ อะไรซื้อก่อน อะไรรอได้ และค่าไฟต่อเดือนของปั๊มลม",
    image: "/images/care.jpg",
    imageAlt: "ปลากัดสีแดงฟ้าในตู้ที่มีต้นไม้น้ำและกรวดสีน้ำเงิน",
    readMin: 6,
    date: "2026-12-25",
    updated: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["setup-betta-tank", "sponge-filter-setup", "feeding-betta"],
    available: true,
  },
  {
    slug: "sponge-filter-setup",
    category: "ตู้และน้ำ",
    title: "วิธีต่อกรองฟองน้ำกับปั๊มลม ทีละขั้น พร้อมวิธีแก้เมื่อลมไม่ออก",
    excerpt:
      "ต่อสายตรงไหน เช็ควาล์วหันด้านไหน วางปั๊มลมสูงหรือต่ำกว่าตู้ ลดแรงลมอย่างไรไม่ให้ปลากัดเหนื่อย และล้างฟองน้ำเมื่อไหร่",
    image: "/images/filter.jpg",
    imageAlt: "ปลากัดครีบยาวสีแดงน้ำเงินใกล้ผิวกระจกตู้",
    readMin: 6,
    date: "2026-12-25",
    updated: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["best-betta-filters", "betta-water", "betta-budget"],
    available: true,
  },
  {
    slug: "betta-not-eating",
    category: "สุขภาพ",
    title: "ปลากัดไม่กินอาหาร เกิดจากอะไร เช็กทีละข้อ",
    excerpt:
      "ปลาเพิ่งมาใหม่ น้ำเย็นช่วงหน้าหนาว น้ำเสีย ท้องอืด หรือป่วย ลำดับการเช็กที่ทำได้เองที่บ้าน และอาการที่ควรพาไปหาสัตวแพทย์",
    image: "/images/photos/clamped-fins.jpg",
    imageAlt: "ปลากัดหุบครีบและเคลื่อนไหวช้า เจ้าของภาพสงสัยว่าน้ำไม่อุ่นพอ",
    readMin: 5,
    date: "2026-12-25",
    updated: "2026-12-26",
    author: "ผู้ดูแล BettaHub",
    related: ["betta-diseases", "feeding-betta", "betta-water"],
    available: true,
  },
];

// ภายในโมดูลเท่านั้น — หน้าเพจใช้ getArticleOrThrow (ไม่เผยตัวที่คืน undefined ออกไป)
function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/**
 * เหมือน getArticle แต่ throw ข้อความที่ระบุ slug แทนการคืน undefined
 * ใช้ที่ top-level ของหน้าบทความ เพื่อให้ build พังพร้อมบริบทชัด (ไม่ใช่ TypeError ลึกลับจาก `!`)
 */
export function getArticleOrThrow(slug: string): Article {
  const article = getArticle(slug);
  if (!article) throw new Error(`Unknown article slug: ${slug}`);
  return article;
}

/**
 * สร้าง metadata ของหน้าบทความให้ DRY — เติม OG scaffold + canonical ครั้งเดียว
 * คง description (เนื้อหา <meta>) กับ ogDescription แยกกัน เพื่อรักษา OG สั้นที่บางหน้าตั้งใจไว้
 */
export function buildArticleMetadata(
  slug: string,
  description: string,
  ogDescription: string = description,
): Metadata {
  const article = getArticleOrThrow(slug);
  const dims = imageDims(article.image);
  const ogImage = {
    url: article.image,
    alt: article.imageAlt,
    ...(dims ? { width: dims.w, height: dims.h } : {}),
  };
  return {
    title: article.title,
    description,
    alternates: {
      canonical: `/articles/${article.slug}`,
      types: { "application/rss+xml": "/feed.xml" },
    },
    openGraph: {
      type: "article",
      locale: "th_TH",
      siteName: SITE_NAME,
      title: article.title,
      description: ogDescription,
      publishedTime: `${article.date}T00:00:00.000Z`,
      modifiedTime: `${article.updated ?? article.date}T00:00:00.000Z`,
      section: article.category,
      authors: [article.author],
      images: [ogImage],
    },
    // ตั้ง twitter ต่อหน้าด้วย — Next 16 merge metadata แบบ shallow: ถ้าลูกไม่ตั้ง twitter
    // จะ "สืบทอด" twitter ของ root (การ์ดหน้าแรก) ทั้งก้อน ทำให้แชร์บทความบน X ขึ้นการ์ดหน้าแรก
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: ogDescription,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

/** บทความในหมวด ตามลำดับใน articles (จัดลำดับการอ่านไว้แล้ว) */
export function articlesInCategory(category: Category): Article[] {
  return articles.filter((a) => a.available && a.category === category);
}

/** บทความที่เปิดอ่านได้ เรียงจากแก้ไขล่าสุด */
export function articlesByUpdate(): Article[] {
  return articles
    .filter((a) => a.available)
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date));
}
