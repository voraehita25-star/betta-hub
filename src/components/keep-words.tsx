import { Children, cloneElement, Fragment, isValidElement, type ReactNode } from "react";
import { TH_MONTHS } from "@/lib/site";

/** คำที่พจนานุกรมตัดคำของเบราว์เซอร์แยกผิด เช่น ไนไตร/ต์ หรือ คลอ/รามีน */
const UNBREAKABLE_WORDS = [
  "ไนเตรต", "ไนไตรต์", "แอมโมเนีย", "คลอรามีน", "ฮิวมิก", "คอปเปอร์ซัลเฟต", "คลอโรควิน", "พราซิควอนเทล",
  "อะม็อกซีซิลลิน", "แอมพิซิลลิน", "อีริโทรมัยซิน", "ฟลอร์เฟนิคอล", "เจนตามัยซิน", "ออกซีเตทราไซคลิน", "ซาลิไซเลต",
  "ฮีตเตอร์", "ซิลิโคน", "อะคริลิก", "ไซริงค์", "เช็ควาล์ว", "อัลตราซาวนด์", "เนสเลอร์",
  "โอเวอร์ฮาล์ฟมูน", "ฮาล์ฟมูน", "คราวน์เทล", "ซูเปอร์เดลตา", "เดลตา", "ดัมโบ้", "มาร์เบิล", "เมทัลลิก",
  "เทอร์ควอยซ์", "รอยัลบลู", "สตีลบลู", "สายพันธุ์", "เพาะพันธุ์", "ปลากัดป่า", "ปลากัด", "จีโนม",
  "แพลงก์ตอน", "อินฟูโซเรีย", "อาร์ทีเมีย", "ไรทะเล", "หนอนแดง", "เตตร้า", "ซิสต์", "โอโอดิเนียม", "ใบหูกวาง",
  "อิลลินอย", "บันเตียเมียนเจย", "แคนเตอร์", "รีแกน", "ฟลาวเวอร์", "ธีโอดอร์", "ตะวันตก", "ตะวันออก",
  "คอมมิชชัน", "รายละเอียด", "เช็กราคา", "เช็กว่า", "ถุงลม", "ปั๊มลม", "ก่อหวอด", "แนวโน้ม", "ใกล้สูญพันธุ์", "ส่วนใหญ่",
  "เท่าไหร่", "เมื่อไหร่", "ดูอย่างไร", "อย่างไร", "แบบไหนดี", "ต้องใส่ไหม", "ทีละชิ้น", "ทีละข้อ", "ทีละขั้น", "แข็งแรง",
];

const NUMBER = String.raw`\d[\d.,]*(?:[–-]\d[\d.,]*)*`;
const UNIT = [
  String.raw`%|°C|ซม\.|มม\.|มก\.\/ล\.|มล\.|ก\.|กรัม|ลิตร|นิ้ว|วัตต์|บาท|องศา|ppm`,
  "ตัว|วัน|เดือน|ปี|สัปดาห์|ชั่วโมง|นาที|ฟอง|เม็ด|มื้อ|ครั้ง|จังหวัด",
].join("|");
const DATE = String.raw`\d{1,2} (?:${TH_MONTHS.join("|")})(?: \d{4})?`;

// คำที่ยาวกว่าต้องมาก่อน ไม่อย่างนั้น "โอเวอร์ฮาล์ฟมูน" จะถูกจับแค่ท่อนหลัง
// eslint-disable-next-line security/detect-non-literal-regexp -- ประกอบจากค่าคงที่ในไฟล์นี้เท่านั้น ไม่มีข้อความจากผู้ใช้
const UNBREAKABLE = new RegExp(
  `(${[...UNBREAKABLE_WORDS].sort((a, b) => b.length - a.length).join("|")}|${DATE}|${NUMBER}(?:\\s?(?:${UNIT}))?)`,
);

function keepWordsInText(text: string): ReactNode {
  const parts = text.split(UNBREAKABLE);
  if (parts.length === 1) return text;
  return (
    <>
      {parts.map((part, index) => {
        // split ด้วยกลุ่มจับหนึ่งกลุ่ม: ตำแหน่งคี่คือส่วนที่ตรงกับ UNBREAKABLE เสมอ
        const isMatch = index % 2 === 1;
        return isMatch ? (
          <span key={index} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        );
      })}
    </>
  );
}

/** กันไม่ให้คำเฉพาะ ช่วงตัวเลข และตัวเลขกับหน่วยถูกตัดขึ้นบรรทัดใหม่กลางคัน ไล่ลงไปถึง children ทุกชั้น */
export function keepWords(node: ReactNode): ReactNode {
  if (typeof node === "string") return keepWordsInText(node);
  if (Array.isArray(node)) return Children.map(node, keepWords);
  if (isValidElement<{ children?: ReactNode }>(node) && node.props.children !== undefined) {
    return cloneElement(node, undefined, Children.map(node.props.children, keepWords));
  }
  return node;
}
