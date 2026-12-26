import type { ReactNode } from "react";
import { keepWords } from "@/components/keep-words";

/** จำนวนคอลัมน์สูงสุดที่ยังอ่านได้บนจอมือถือโดยไม่ต้องเลื่อน */
const MAX_COLUMNS_WITHOUT_SCROLL = 3;

/** ตารางข้อมูลในบทความ — คอลัมน์แรกเป็นหัวแถว ตารางกว้างเลื่อนแนวนอนได้บนจอแคบ */
export function DataTable({
  caption,
  columns,
  rows,
  numericColumns = [],
}: {
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly [string, ...ReactNode[]])[];
  /** ชื่อคอลัมน์ที่เป็นตัวเลขล้วน จัดชิดขวาให้หลักตรงกัน */
  numericColumns?: readonly string[];
}) {
  const alignClass = (column: string | undefined) =>
    column !== undefined && numericColumns.includes(column) ? "text-right tabular-nums" : "";
  const scrollsOnMobile = columns.length > MAX_COLUMNS_WITHOUT_SCROLL;
  return (
    // min-w ดันตารางลงใต้กล่องข้อมูลเมื่อที่ข้างกล่องแคบเกินไป แทนที่จะถูกตัดขอบ
    <div className="my-7 flow-root max-w-full min-w-[min(100%,30rem)] overflow-x-auto">
      <table
        className={`w-full border-collapse text-left text-[0.93rem] leading-relaxed sm:text-[0.97rem] ${scrollsOnMobile ? "min-w-[36rem]" : ""}`}
      >
        <caption className="pb-2 text-left font-heading font-semibold">
          {keepWords(caption)}
          {scrollsOnMobile && (
            <span className="block text-sm font-normal text-muted-foreground sm:hidden">เลื่อนตารางไปทางขวาเพื่อดูต่อ</span>
          )}
        </caption>
        <thead>
          <tr className="border-y border-foreground">
            {columns.map((column) => (
              <th key={column} scope="col" className={`px-2 py-2 align-bottom font-semibold first:pl-0 sm:px-3 ${alignClass(column)}`}>
                {keepWords(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name} className="border-b border-border">
              <th scope="row" className="py-2.5 pr-2 align-top font-semibold sm:pr-3">
                {keepWords(name)}
              </th>
              {cells.map((cell, index) => (
                <td key={columns[index + 1]} className={`px-2 py-2.5 align-top sm:px-3 ${alignClass(columns[index + 1])}`}>
                  {keepWords(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
