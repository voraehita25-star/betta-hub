import { Fragment } from "react";

/** ช่องว่างที่ไม่ได้อยู่ในวงเล็บ — ชื่อวิทยาศาสตร์ในวงเล็บต้องอยู่บรรทัดเดียวกัน */
const PHRASE_BREAK = / (?![^(]*\))/;

/**
 * หัวเรื่องภาษาไทยที่ขึ้นบรรทัดใหม่ตรงช่องว่างระหว่างวลีก่อน
 * เบราว์เซอร์ตัดคำไทยกลางวลีได้ เช่น "เท่า/ไหร่" ซึ่งอ่านสะดุดในตัวอักษรขนาดใหญ่
 */
export function PhraseWrap({ text }: { text: string }) {
  return text.split(PHRASE_BREAK).map((phrase, index) => (
    <Fragment key={`${index}-${phrase}`}>
      {index > 0 && " "}
      <span className="inline-block">{phrase}</span>
    </Fragment>
  ));
}
