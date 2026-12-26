import Link from "next/link";
import { getArticleOrThrow, buildArticleMetadata } from "@/lib/content";
import { ArticleLayout } from "@/components/article-layout";
import { Callout, GearPick, SPEC_ONLY_LABEL } from "@/components/article-ui";
import { createCite } from "@/components/citations";
import { DataTable } from "@/components/data-table";
import { MERCK_ENVIRONMENT, RSPCA, UF_AMMONIA } from "@/lib/sources";
import type { TocItem } from "@/components/toc-nav";

const article = getArticleOrThrow("betta-budget");

export const metadata = buildArticleMetadata(
  "betta-budget",
  "เลี้ยงปลากัดใช้งบเท่าไหร่ รวมราคาตู้ น้ำยาปรับสภาพน้ำ กรองฟองน้ำ ปั๊มลม และอาหารทีละชิ้น เทียบชุดไม่มีกรองกับชุดมีกรอง พร้อมค่าไฟต่อเดือนและของที่ควรซื้อก่อน",
  "รวมราคาอุปกรณ์เลี้ยงปลากัดทีละชิ้น เทียบชุดไม่มีกรองกับชุดมีกรอง และของที่ควรซื้อก่อน",
);

type BudgetItem = { name: string; baht: number };

// ราคาจาก product-info/*/info.md — ยอดรวมคำนวณจากรายการ ไม่พิมพ์ตัวเลขซ้ำ
const MAIN_TANK: BudgetItem = { name: "ตู้กระจก 12 นิ้ว (30×19×21 ซม.)", baht: 422 };
const CORE_ITEMS: readonly BudgetItem[] = [
  MAIN_TANK,
  { name: "น้ำยาปรับสภาพน้ำ 50 มล.", baht: 215 },
  { name: "อาหารเม็ด Hikari Betta Bio-Gold 2.5 กรัม", baht: 65 },
  { name: "เทอร์โมมิเตอร์ดิจิทัล", baht: 35 },
];
const FILTER_ITEMS: readonly BudgetItem[] = [
  { name: "ปั๊มลม SOBO SB-348", baht: 220 },
  { name: "กรองฟองน้ำ XINYOU XY-2835", baht: 45 },
  { name: "สายซิลิโคน 4/6 มม. ยาว 1 เมตร", baht: 22 },
  { name: "เช็ควาล์ว (ขายเป็นชุด 10 ตัว)", baht: 54 },
];

const SMALL_TANK_BAHT = 350;

const sumBaht = (items: readonly BudgetItem[]) => items.reduce((total, item) => total + item.baht, 0);
const coreTotal = sumBaht(CORE_ITEMS);
const filterTotal = sumBaht(FILTER_ITEMS);
const fullTotal = (coreTotal + filterTotal).toLocaleString("th-TH");
const smallTankSaving = MAIN_TANK.baht - SMALL_TANK_BAHT;

const toRow = ({ name, baht }: BudgetItem) => [name, baht] as const;

const SOURCES = [MERCK_ENVIRONMENT, UF_AMMONIA, RSPCA] as const;

const Cite = createCite(SOURCES);

const TOC: readonly TocItem[] = [
  { label: "ตารางราคาทีละชิ้น", id: "table" },
  { label: "ของเสริมที่ควรเผื่องบ", id: "extras" },
  { label: "ตู้: จ่ายกับขนาดก่อนความสวย", id: "tank" },
  { label: "ชุดกรอง: จ่ายเพิ่มแล้วได้อะไร", id: "filter" },
  { label: "อาหาร: ซองเล็กหรือซองใหญ่", id: "food" },
  { label: "งบจำกัด ซื้ออะไรก่อน", id: "order" },
];

const FAQ = [
  {
    q: "เลี้ยงปลากัด 1 ตัวใช้งบเริ่มต้นเท่าไหร่?",
    a: `ตู้ น้ำยาปรับสภาพน้ำ อาหาร และเทอร์โมมิเตอร์รวมราว ${coreTotal} บาท ถ้าเพิ่มชุดกรองฟองน้ำจะเป็นราว ${fullTotal} บาท ยังไม่รวมตัวปลา ค่าส่ง และฝาตู้ (ราคาปี 2569)`,
  },
  {
    q: "ปั๊มลมตู้ปลาเปิดทั้งวันกินไฟเท่าไหร่?",
    a: "ปั๊มลม 5 วัตต์เปิดตลอด 24 ชั่วโมงใช้ไฟราว 3.6 หน่วยต่อเดือน ถ้าค่าไฟหน่วยละ 4–5 บาทจะตกเดือนละ 14–18 บาท",
  },
  {
    q: "งบน้อยควรตัดอะไรออกก่อน?",
    a: "ตัดของแต่งและเลื่อนชุดกรองออกไปก่อนได้ แล้วเปลี่ยนน้ำให้ถี่ขึ้นแทน แต่ไม่ควรตัดขนาดตู้ น้ำยาปรับสภาพน้ำ และอาหารสูตรปลากัด",
  },
];

export default function Article() {
  return (
    <ArticleLayout article={article} toc={TOC} sources={SOURCES} faq={FAQ}>
      <p>
        ของที่ต้องมีวันแรกรวมราว {coreTotal} บาทถ้ายังไม่ใช้เครื่องกรอง และราว {fullTotal} บาทถ้ามีกรองฟองน้ำครบชุด
        ยังไม่รวมตัวปลา ค่าส่ง ฝาตู้ และของเสริมในตารางที่สอง
      </p>

      <h2 id="table">ตารางราคาทีละชิ้น</h2>
      <DataTable
        caption="อุปกรณ์หลักสำหรับปลากัด 1 ตัว"
        columns={["รายการ", "บาท"]}
        numericColumns={["บาท"]}
        rows={[
          ...CORE_ITEMS.map(toRow),
          ["รวมชุดไม่มีกรอง", <strong key="core">{coreTotal}</strong>],
          ...FILTER_ITEMS.map(toRow),
          ["รวมชุดมีกรอง", <strong key="full">{fullTotal}</strong>],
        ]}
      />
      <p>
        ปั๊มลม กรอง สายลม และอาหารเป็นราคาเดือนมิถุนายน 2569 ที่เหลือเป็นราคาเดือนธันวาคม 2569
        ดูราคาล่าสุดที่หน้าร้านก่อนสั่ง ค่าส่งของตู้กระจกมักแพงกว่าของชิ้นอื่น
      </p>
      <p>
        ถ้ามีที่พักน้ำประปา 1–2 วันและน้ำแถวบ้านไม่มีคลอรามีน ตัดน้ำยาออกได้
        <Cite id="merck-environment" /> ส่วนฝาตู้ให้ถามร้านก่อน หน้าร้านของตู้ในหน้านี้ไม่ได้บอกว่ามีฝามาด้วย
      </p>
      <GearPick
        label={SPEC_ONLY_LABEL}
        name="เทอร์โมมิเตอร์และน้ำยาปรับสภาพน้ำ"
        price="35 บาท และเริ่มที่ 215 บาท (ธันวาคม 2569)"
        links={[
          { label: "ดูเทอร์โมมิเตอร์", key: "thermometer" },
          { label: "ดูน้ำยาปรับสภาพน้ำ", key: "water-conditioner" },
        ]}
        why="สองอย่างนี้กันเรื่องที่พลาดแล้วแก้ไม่ทันในวันแรก คือคลอรีนในน้ำประปา กับน้ำที่เย็นหรือร้อนเกินโดยไม่รู้ตัว"
      />

      <h2 id="extras">ของเสริมที่ควรเผื่องบ</h2>
      <DataTable
        caption="ของเสริมและราคา (ธันวาคม 2569)"
        columns={["รายการ", "บาท", "ซื้อเมื่อไหร่"]}
        numericColumns={["บาท"]}
        rows={[
          ["สายดูดน้ำขนาดเล็ก", 165, "ภายในเดือนแรก"],
          [
            "ชุดตรวจแอมโมเนีย 150 ครั้ง",
            671,
            <>
              ถ้างบถึง ตู้ใหม่ใช้เวลา 6–8 สัปดาห์กว่าจะนิ่ง
              <Cite id="uf-ammonia" />
            </>,
          ],
        ]}
      />
      <p>
        ชุดตรวจเป็นของแพงที่สุดในหน้านี้แต่ไม่ได้ใช้ทุกวัน ถ้ามีเพื่อนเลี้ยงปลาอยู่ใกล้กัน หารกันซื้อก็ได้
        หรือเอาน้ำตู้ใส่ขวดไปให้ร้านปลาที่มีชุดตรวจช่วยดู
      </p>
      <p>
        ฮีตเตอร์ยังไม่ต้องเผื่องบจนกว่าจะวัดแล้วน้ำต่ำกว่า 24°C ถ้าต้องซื้อ ดูวิธีเลือกวัตต์ที่{" "}
        <Link href="/articles/betta-water#heater">ฮีตเตอร์สำหรับตู้เล็ก</Link>
      </p>
      <GearPick
        label={SPEC_ONLY_LABEL}
        name="ของที่ซื้อตามทีหลังได้"
        price="165 บาท และ 671 บาท (ธันวาคม 2569)"
        links={[
          { label: "ดูสายดูดน้ำ", key: "siphon" },
          { label: "ดูชุดตรวจแอมโมเนีย", key: "ammonia-test" },
        ]}
        why="ไม่ต้องซื้อครบในครั้งเดียว ดูคอลัมน์ขวาของตารางว่าบ้านคุณเข้าเงื่อนไขไหน"
      />

      <h2 id="tank">ตู้: จ่ายกับขนาดก่อนความสวย</h2>
      <p>
        น้ำยิ่งมาก ของเสียยิ่งเจือจางและอุณหภูมิยิ่งแกว่งช้า ตู้ใหญ่จึงดูแลง่ายกว่าตู้จิ๋ว
      </p>

      <GearPick
        label={SPEC_ONLY_LABEL}
        name="ตู้กระจก Crystal Clear Nano 12 นิ้ว"
        price={`${MAIN_TANK.baht} บาท (ธันวาคม 2569)`}
        why="ขนาด 30×19×21 ซม. จุเต็มตู้ราว 12 ลิตร เป็นใบที่เราใช้คิดงบในตารางข้างบน"
        points={["ร้านรับประกันแตกระหว่างส่ง และรั่วซึม 1 ปี"]}
        affiliateKey="tank-12-inch"
      />

      <GearPick
        label="ตู้สำหรับพื้นที่จำกัด"
        name="ตู้ปลานาโนหน้าโค้ง 10 นิ้ว"
        price={`${SMALL_TANK_BAHT} บาท (มิถุนายน 2569)`}
        image="/images/products/nano-tank-10inch.png"
        imageAlt="ตู้ปลานาโนกระจกใส 10 นิ้ว มุมหน้าโค้ง ขนาด 26x17x19 ซม."
        links={[{ label: "เช็กราคาตู้", key: "betta-tank-5l" }]}
        why="ขนาดวางบนโต๊ะทำงานได้ ความจุเต็มตู้ราว 8.4 ลิตร กระจกหนา 4 มม."
        points={[
          "26×17×19 ซม.: วัดพื้นที่วางก่อนสั่ง",
          "น้ำจริงจะน้อยกว่า 8.4 ลิตร เพราะเว้นขอบบนและมีกรวดกับของแต่ง",
        ]}
      />

      <Callout tone="warn" title="ถ้ามีที่วาง อย่าเลือกใบ 10 นิ้ว">
        RSPCA ออสเตรเลียแนะนำตู้ปลากัด 20 ลิตรขึ้นไป และให้ 10 ลิตรเป็นขั้นต่ำสุด
        <Cite id="rspca" /> ตู้ 10 นิ้วเล็กกว่าเกณฑ์ และประหยัดกว่าตู้ 12 นิ้วแค่ {smallTankSaving} บาท
        ถ้าเลือกใบเล็กต้องเปลี่ยนน้ำบ่อยกว่า ดูปริมาณต่อสัปดาห์ได้ที่{" "}
        <Link href="/tools/water-change">เครื่องคำนวณการเปลี่ยนน้ำ</Link>
      </Callout>

      <h2 id="filter">ชุดกรอง: จ่ายเพิ่มแล้วได้อะไร</h2>
      <p>
        ส่วนต่าง {filterTotal} บาทซื้อที่อยู่ให้แบคทีเรียดีซึ่งช่วยย่อยของเสีย น้ำจึงนิ่งกว่าตู้ที่ไม่มีกรอง
        แต่ยังต้องเปลี่ยนน้ำทุกสัปดาห์อยู่ดี
      </p>

      <GearPick
        label="ชุดกรอง 4 ชิ้น"
        name="กรองฟองน้ำ + ปั๊มลม + สายซิลิโคน + เช็ควาล์ว"
        price={`รวม ${filterTotal} บาท`}
        images={[
          { src: "/images/products/sponge-filter-xy2835.png", alt: "กรองฟองน้ำ XINYOU XY-2835 สำหรับตู้ปลากัด", label: "กรอง" },
          { src: "/images/products/air-pump-sobo-sb348.png", alt: "ปั๊มลมตู้ปลา SOBO SB-348 แบบ 2 ทาง พร้อมกล่อง", label: "ปั๊มลม" },
          { src: "/images/products/air-line-silicone-light.png", alt: "สายซิลิโคนตู้ปลา AQUAPRO สีเทาอ่อน ขนาด 4/6 มม.", label: "สายลม" },
          { src: "/images/products/check-valve-4mm.jpg", alt: "เช็ควาล์วพลาสติกสองตัว ยาว 5.4 ซม. หัวต่อ 4 มม.", label: "เช็ควาล์ว" },
        ]}
        links={[
          { label: "เช็กราคากรอง", key: "sponge-filter" },
          { label: "เช็กราคาปั๊มลม", key: "air-pump" },
          { label: "เช็กราคาสายลม", key: "air-line" },
          { label: "เช็กราคาเช็ควาล์ว", key: "check-valve" },
        ]}
        why="กรองฟองน้ำให้กระแสน้ำเบา เหมาะกับปลาครีบยาว กรอง ปั๊ม และสายต้องใช้ด้วยกัน ส่วนเช็ควาล์วต้องมีถ้าวางปั๊มต่ำกว่าขอบตู้"
        points={[
          "XY-2835 สำหรับตู้ไม่เกิน 40 ลิตร: เทียบความสูงกับตู้ก่อนสั่ง",
          "SB-348 ปรับแรงลมได้ 2 ระดับ ตู้เล็กเริ่มจากระดับต่ำ",
          "วัดระยะจากปั๊มถึงก้นตู้ก่อนเลือกความยาวสาย",
          "เช็ควาล์วคัดจากสเปก ยังไม่ได้ลองใช้",
        ]}
      />

      <p>
        ปั๊มลม 5 วัตต์เปิดตลอด 24 ชั่วโมงใช้ไฟราว 3.6 หน่วยต่อเดือน ถ้าค่าไฟหน่วยละ 4–5 บาท ก็ตกเดือนละ 14–18 บาท
      </p>

      <h2 id="food">อาหาร: ซองเล็กหรือซองใหญ่</h2>
      <p>
        ซอง 20 กรัมราคา 195 บาท ตกกรัมละเกือบ 10 บาท ส่วนซอง 2.5 กรัมราคา 65 บาท ตกกรัมละ 26 บาท
        ซองใหญ่คุ้มกว่าต่อกรัม แต่ปลากัดตัวเดียวกินวันละไม่กี่เม็ด และอาหารที่เปิดนานจะเสื่อม
        มีปลาตัวเดียวให้เริ่มจากซองเล็ก
      </p>

      <GearPick
        label="อาหารหลัก"
        name="Hikari Betta Bio-Gold"
        price="65 บาท (2.5 ก.) · 195 บาท (20 ก.)"
        image="/images/products/hikari-betta-bio-gold.png"
        imageAlt="อาหารปลากัด Hikari Betta Bio-Gold ขนาด 2.5 กรัม แบบบลิสเตอร์"
        links={[{ label: "เช็กราคาอาหาร", key: "betta-pellets" }]}
        why="อาหารเม็ดสูตรปลากัด โปรตีน 38% เม็ดลอยน้ำ จึงเห็นง่ายว่าปลากินหมดหรือเหลือ"
      />

      <h2 id="order">งบจำกัด ซื้ออะไรก่อน</h2>
      <ol>
        <li>ตู้ที่ใหญ่ที่สุดเท่าที่งบกับพื้นที่รับได้ พร้อมฝา</li>
        <li>น้ำยาปรับสภาพน้ำและอาหารปลากัด</li>
        <li>เทอร์โมมิเตอร์ แล้วค่อยซื้อฮีตเตอร์ถ้าวัดแล้วน้ำต่ำกว่า 24°C</li>
        <li>ชุดกรองฟองน้ำ</li>
        <li>ของแต่งตู้</li>
      </ol>
      <p>
        เตรียมตู้และน้ำให้เสร็จก่อนซื้อปลา ขั้นตอนทั้งหมดอยู่ใน{" "}
        <Link href="/articles/setup-betta-tank">คู่มือจัดตู้ปลากัด</Link>
      </p>
    </ArticleLayout>
  );
}
