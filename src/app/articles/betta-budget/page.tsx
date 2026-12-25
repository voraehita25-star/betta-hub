import Link from "next/link";
import { getArticleOrThrow, buildArticleMetadata } from "@/lib/content";
import {
  ArticleHeader,
  TableOfContents,
  Callout,
  GearPick,
  FAQ,
  ArticleFooterNav,
} from "@/components/article-ui";
import { JsonLd } from "@/components/json-ld";
import { articleJsonLd } from "@/lib/jsonld";

const article = getArticleOrThrow("betta-budget");

export const metadata = buildArticleMetadata(
  "betta-budget",
  "เลี้ยงปลากัดใช้งบเท่าไหร่ รวมราคาตู้ กรองฟองน้ำ ปั๊มลม สายลม และอาหารทีละชิ้น เทียบชุดเล็กสุดกับชุดมีกรอง พร้อมค่าไฟต่อเดือนและของที่ควรซื้อก่อน",
  "รวมราคาอุปกรณ์เลี้ยงปลากัดทีละชิ้น เทียบชุดเล็กสุดกับชุดมีกรอง และของที่ควรซื้อก่อน",
);

type BudgetItem = { name: string; baht: number };

// ราคาจาก product-info/*/info.md (บันทึกเมื่อมิถุนายน 2026) — ยอดรวมคำนวณจากรายการ ไม่พิมพ์ตัวเลขซ้ำ
const CORE_ITEMS: BudgetItem[] = [
  { name: "ตู้ปลานาโน 10 นิ้ว (26×17×19 ซม.)", baht: 350 },
  { name: "อาหารเม็ด Hikari Betta Bio-Gold 2.5 กรัม", baht: 65 },
];
const FILTER_ITEMS: BudgetItem[] = [
  { name: "ปั๊มลม SOBO SB-348", baht: 220 },
  { name: "กรองฟองน้ำ XINYOU XY-2835", baht: 45 },
  { name: "สายซิลิโคน 4/6 มม. ยาว 1 เมตร", baht: 22 },
];

const sumBaht = (items: BudgetItem[]) => items.reduce((total, item) => total + item.baht, 0);
const coreTotal = sumBaht(CORE_ITEMS);
const filterTotal = sumBaht(FILTER_ITEMS);
const fullTotal = coreTotal + filterTotal;

function BudgetTable() {
  return (
    <div className="my-8 overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left text-base">
        <caption className="sr-only">ราคาอุปกรณ์เลี้ยงปลากัดทีละชิ้น</caption>
        <thead className="bg-muted/50">
          <tr>
            <th scope="col" className="px-5 py-3 font-semibold">รายการ</th>
            <th scope="col" className="px-5 py-3 text-right font-semibold">บาท</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {CORE_ITEMS.map((item) => (
            <tr key={item.name}>
              <td className="px-5 py-3">{item.name}</td>
              <td className="px-5 py-3 text-right tabular-nums">{item.baht}</td>
            </tr>
          ))}
          <tr className="bg-muted/30 font-semibold">
            <th scope="row" className="px-5 py-3">รวมชุดเล็กสุด (ไม่มีกรอง)</th>
            <td className="px-5 py-3 text-right tabular-nums">{coreTotal}</td>
          </tr>
          {FILTER_ITEMS.map((item) => (
            <tr key={item.name}>
              <td className="px-5 py-3">{item.name}</td>
              <td className="px-5 py-3 text-right tabular-nums">{item.baht}</td>
            </tr>
          ))}
          <tr className="bg-muted/30 font-semibold">
            <th scope="row" className="px-5 py-3">รวมชุดมีกรอง</th>
            <td className="px-5 py-3 text-right tabular-nums">{fullTotal}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function Article() {
  return (
    <article>
      <JsonLd data={articleJsonLd(article)} />
      <ArticleHeader article={article} />

      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <div className="article-prose">
          <p className="article-lead">
            อุปกรณ์หลักเริ่มที่ราว {coreTotal} บาทถ้ายังไม่ใช้เครื่องกรอง และราว {fullTotal} บาทถ้ามีกรองฟองน้ำครบชุด
            ยังไม่รวมตัวปลา ค่าส่ง และของจุกจิกอย่างน้ำยาปรับสภาพน้ำ
          </p>

          <TableOfContents
            items={[
              { label: "ตารางราคาทีละชิ้น", id: "table" },
              { label: "ของที่ยังไม่รวมในตาราง", id: "extras" },
              { label: "ตู้: จ่ายกับขนาดก่อนความสวย", id: "tank" },
              { label: "ชุดกรอง: จ่ายเพิ่มแล้วได้อะไร", id: "filter" },
              { label: "อาหาร: ซองเล็กหรือซองใหญ่", id: "food" },
              { label: "งบจำกัด ซื้ออะไรก่อน", id: "order" },
            ]}
          />

          <h2 id="table">1. ตารางราคาทีละชิ้น</h2>
          <BudgetTable />
          <p>
            ราคาบันทึกไว้เมื่อเดือนมิถุนายน 2026 และเปลี่ยนได้ตามร้านกับโปรโมชัน ดูราคาล่าสุดที่หน้าร้านก่อนสั่ง
          </p>

          <h2 id="extras">2. ของที่ยังไม่รวมในตาราง</h2>
          <ul>
            <li>
              <strong>น้ำยาปรับสภาพน้ำ</strong> — จำเป็นถ้าน้ำประปาแถวบ้านมีคลอรามีน เพราะการพักน้ำอย่างเดียวไม่พอ
            </li>
            <li>
              <strong>ฝาปิดตู้</strong> — ปลากัดกระโดดได้ ถามร้านก่อนว่าตู้มีฝามาด้วยไหม
            </li>
            <li>
              <strong>เช็ควาล์วและวาล์วหรี่ลม</strong> — ใช้คู่กับชุดกรอง (ดู{" "}
              <Link href="/articles/sponge-filter-setup">วิธีต่อกรองฟองน้ำกับปั๊มลม</Link>)
            </li>
            <li>
              <strong>ฮีตเตอร์และเทอร์โมมิเตอร์</strong> — สำคัญในบ้านที่อากาศเย็นหรือเปิดแอร์ทั้งวัน
            </li>
            <li>กระชอน สายดูดตะกอน และของแต่งที่ให้ปลาหลบได้</li>
          </ul>

          <h2 id="tank">3. ตู้: จ่ายกับขนาดก่อนความสวย</h2>
          <p>
            น้ำยิ่งมาก ของเสียยิ่งเจือจางและอุณหภูมิยิ่งแกว่งช้า ตู้ใหญ่จึงดูแลง่ายกว่าตู้จิ๋ว
          </p>

          <GearPick
            label="ตู้สำหรับพื้นที่จำกัด"
            name="ตู้ปลานาโนหน้าโค้ง 10 นิ้ว"
            price="350 บาท"
            image="/images/products/nano-tank-10inch.png"
            imageAlt="ตู้ปลานาโนกระจกใส 10 นิ้ว มุมหน้าโค้ง ขนาด 26x17x19 ซม."
            links={[{ label: "เช็กราคาตู้", key: "betta-tank-5l" }]}
            why="ขนาดวางบนโต๊ะทำงานได้ ความจุเต็มตู้ราว 8.4 ลิตร กระจกหนา 4 มม."
            points={[
              "26×17×19 ซม. — วัดพื้นที่วางก่อนสั่ง",
              "น้ำจริงจะน้อยกว่า 8.4 ลิตร เพราะเว้นขอบบนและมีกรวดกับของแต่ง",
            ]}
          />

          <Callout tone="warn" title="ถ้ามีที่วาง เลือกตู้ใหญ่กว่านี้">
            RSPCA ออสเตรเลียแนะนำตู้ปลากัด 20 ลิตรขึ้นไป และให้ 10 ลิตรเป็นขั้นต่ำสุด
            ตู้นาโนใบนี้เล็กกว่าเกณฑ์นั้น จึงต้องเปลี่ยนน้ำสม่ำเสมอกว่า คำนวณปริมาณน้ำที่ต้องเปลี่ยนได้ที่{" "}
            <Link href="/tools/water-change">เครื่องคำนวณการเปลี่ยนน้ำ</Link>
          </Callout>

          <h2 id="filter">4. ชุดกรอง: จ่ายเพิ่มแล้วได้อะไร</h2>
          <p>
            ส่วนต่าง {filterTotal} บาทซื้อที่อยู่ให้แบคทีเรียดีซึ่งช่วยย่อยของเสีย น้ำจึงนิ่งกว่าตู้ที่ไม่มีกรอง
            แต่ยังต้องเปลี่ยนน้ำทุกสัปดาห์อยู่ดี
          </p>

          <GearPick
            label="ชุดกรอง 3 ชิ้น"
            name="กรองฟองน้ำ + ปั๊มลม + สายซิลิโคน"
            price={`รวม ${filterTotal} บาท`}
            images={[
              { src: "/images/products/sponge-filter-xy2835.png", alt: "กรองฟองน้ำ XINYOU XY-2835 สำหรับตู้ปลากัด", label: "กรอง" },
              { src: "/images/products/air-pump-sobo-sb348.png", alt: "ปั๊มลมตู้ปลา SOBO SB-348 แบบ 2 ทาง พร้อมกล่อง", label: "ปั๊มลม" },
              { src: "/images/products/air-line-silicone-light.png", alt: "สายซิลิโคนตู้ปลา AQUAPRO สีเทาอ่อน ขนาด 4/6 มม.", label: "สายลม" },
            ]}
            links={[
              { label: "เช็กราคากรอง", key: "sponge-filter" },
              { label: "เช็กราคาปั๊มลม", key: "air-pump" },
              { label: "เช็กราคาสายลม", key: "air-line" },
            ]}
            why="กรองฟองน้ำให้กระแสน้ำเบา เหมาะกับปลาครีบยาว ทั้งสามชิ้นต้องใช้ด้วยกันจึงจะทำงานได้"
            points={[
              "XY-2835 สำหรับตู้ไม่เกิน 40 ลิตร — เทียบความสูงกับตู้ก่อนสั่ง",
              "SB-348 ปรับแรงลมได้ 2 ระดับ ตู้เล็กเริ่มจากระดับต่ำ",
              "วัดระยะจากปั๊มถึงก้นตู้ก่อนเลือกความยาวสาย",
            ]}
          />

          <p>
            ปั๊มลม 5 วัตต์เปิดตลอด 24 ชั่วโมงใช้ไฟราว 3.6 หน่วยต่อเดือน ถ้าค่าไฟหน่วยละ 4–5 บาท ก็ตกเดือนละ 14–18 บาท
          </p>

          <h2 id="food">5. อาหาร: ซองเล็กหรือซองใหญ่</h2>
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

          <h2 id="order">6. งบจำกัด ซื้ออะไรก่อน</h2>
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

          <h2 id="sources">แหล่งอ้างอิง</h2>
          <ul>
            <li>
              ขนาดตู้:{" "}
              <a
                href="https://kb.rspca.org.au/knowledge-base/how-should-i-care-for-my-siamese-fighting-fish/"
                target="_blank"
                rel="noopener noreferrer"
              >
                RSPCA Australia
              </a>
            </li>
            <li>ราคาและสเปกสินค้า: หน้าร้านของสินค้าแต่ละชิ้น บันทึกเมื่อมิถุนายน 2026</li>
          </ul>
        </div>

        <FAQ
          items={[
            {
              q: "เลี้ยงปลากัด 1 ตัวใช้งบเริ่มต้นเท่าไหร่?",
              a: `ตู้กับอาหารรวมราว ${coreTotal} บาท ถ้าเพิ่มกรองฟองน้ำ ปั๊มลม และสายลมจะเป็นราว ${fullTotal} บาท ยังไม่รวมตัวปลา ค่าส่ง และน้ำยาปรับสภาพน้ำ (ราคาเมื่อมิถุนายน 2026)`,
            },
            {
              q: "ปั๊มลมตู้ปลาเปิดทั้งวันกินไฟเท่าไหร่?",
              a: "ปั๊มลม 5 วัตต์เปิดตลอด 24 ชั่วโมงใช้ไฟราว 3.6 หน่วยต่อเดือน ถ้าค่าไฟหน่วยละ 4–5 บาทจะตกเดือนละ 14–18 บาท",
            },
            {
              q: "งบน้อยควรตัดอะไรออกก่อน?",
              a: "ตัดของแต่งและเลื่อนชุดกรองออกไปก่อนได้ แล้วเปลี่ยนน้ำให้ถี่ขึ้นแทน แต่ไม่ควรตัดขนาดตู้ น้ำยาปรับสภาพน้ำ และอาหารสูตรปลากัด",
            },
          ]}
        />

        <ArticleFooterNav currentSlug={article.slug} />
      </div>
    </article>
  );
}
