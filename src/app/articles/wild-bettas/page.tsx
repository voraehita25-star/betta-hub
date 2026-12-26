import Link from "next/link";
import { getArticleOrThrow, buildArticleMetadata } from "@/lib/content";
import { ArticleLayout, type Fact } from "@/components/article-layout";
import { Callout } from "@/components/article-ui";
import { createCite } from "@/components/citations";
import { DataTable } from "@/components/data-table";
import { Figure } from "@/components/figure";
import { FISHBASE_SPLENDENS, KOWASUPAT_2014, KWON, MONVISES, ONEP_2020, PANIJPAN_2020 } from "@/lib/sources";
import type { TocItem } from "@/components/toc-nav";

const article = getArticleOrThrow("wild-bettas");

export const metadata = buildArticleMetadata(
  "wild-bettas",
  "ปลากัดป่าของไทยมีชนิดไหนบ้าง วิธีดูปลากัดภาคกลาง ภาคใต้ อีสาน มหาชัย และบางคล้าจากแก้ม หาง และเกล็ด พร้อมตารางเทียบ ถิ่นที่พบ ปลากัดอมไข่ และสถานะการอนุรักษ์",
  "ดูปลากัดป่าของไทยแต่ละชนิดจากแก้มและหาง พร้อมถิ่นที่พบและสถานะการอนุรักษ์",
);

const SOURCES = [
  {
    id: "prukudom-2026",
    title: "ปลากัดป่าก่อหวอดและอมไข่ในไทย (Prukudom และคณะ, 2026)",
    publisher: "Animals",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12896975/",
  },
  PANIJPAN_2020,
  {
    id: "phylogeography-2019",
    title: "Phylogeography of Betta and Trichopsis (Laosinchai และ Panijpan, 2019)",
    publisher: "วารสารองค์การพิพิธภัณฑ์วิทยาศาสตร์แห่งชาติ",
    url: "https://journal.nsm.or.th/sites/default/files/2023-10/05-Phylogeography%20of%20Betta%20and%20Trichopsis.pdf",
  },
  KOWASUPAT_2014,
  FISHBASE_SPLENDENS,
  ONEP_2020,
  MONVISES,
  {
    id: "fishbase-imbellis",
    title: "Betta imbellis",
    publisher: "FishBase",
    url: "https://www.fishbase.se/summary/12038",
  },
  {
    id: "fishbase-smaragdina",
    title: "Betta smaragdina",
    publisher: "FishBase",
    url: "https://www.fishbase.se/summary/12047",
  },
  {
    id: "mahachai-2012",
    title: "Betta mahachaiensis, a new species (Kowasupat และคณะ, 2012)",
    publisher: "Zootaxa",
    url: "https://www.mapress.com/zootaxa/2012/f/zt03522p060.pdf",
  },
  {
    id: "mahachai-2025",
    title: "ประชากรและความหลากหลายทางพันธุกรรมของปลากัดมหาชัย (2025)",
    publisher: "Animals",
    url: "https://www.mdpi.com/2076-2615/15/19/2820",
  },
  {
    id: "onep-2005",
    title: "Thailand Red Data: Fishes (2005)",
    publisher: "สำนักงานนโยบายและแผนทรัพยากรธรรมชาติและสิ่งแวดล้อม",
    url: "https://chm-thai.onep.go.th/wp-content/uploads/2021/10/ONEP_V16.pdf",
  },
  {
    id: "siamorientalis-2012",
    title: "Betta siamorientalis, a new species (Kowasupat และคณะ, 2012)",
    publisher: "Vertebrate Zoology",
    url: "https://vertebrate-zoology.arphahub.com/article/31398/",
  },
  {
    id: "mouthbrooder-dna-2014",
    title: "DNA ของปลากัดอมไข่ในไทย (Panijpan และคณะ, 2014)",
    publisher: "Meta Gene",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4287851/",
  },
  {
    id: "iucn-simplex",
    title: "เรื่องของปลากัดกระบี่ (2025)",
    publisher: "IUCN",
    url: "https://iucn.org/node/44261",
  },
  KWON,
] as const;

const Cite = createCite(SOURCES);

const FACTS: readonly Fact[] = [
  { label: "กลุ่มก่อหวอด", value: "5 ชนิดในไทย" },
  { label: "กลุ่มอมไข่", value: "อย่างน้อย 7 ชนิดในบัญชีไทย" },
  { label: "จุดดูอันดับแรก", value: "สีที่แก้ม แล้วดูแดงที่หาง" },
  { label: "น่าห่วงที่สุด", value: "ปลากัดมหาชัยและปลากัดกระบี่" },
];

const TOC: readonly TocItem[] = [
  { label: "ก่อหวอดกับอมไข่", id: "two-groups" },
  { label: "ตารางดูชนิด", id: "identify" },
  { label: "ปลากัดภาคกลาง", id: "splendens" },
  { label: "ปลากัดภาคใต้", id: "imbellis" },
  { label: "ปลากัดอีสาน", id: "smaragdina" },
  { label: "ปลากัดมหาชัย", id: "mahachaiensis" },
  { label: "ปลากัดบางคล้า", id: "siamorientalis" },
  { label: "ปลากัดอมไข่", id: "mouthbrooders" },
  { label: "ปลาป่าในตลาดเป็นของแท้ไหม", id: "hybrids" },
];

const FAQ = [
  {
    q: "ปลากัดป่าไทยมีกี่ชนิด?",
    a: "กลุ่มก่อหวอดมี 5 ชนิด คือ splendens, imbellis, siamorientalis, mahachaiensis และ smaragdina ส่วนกลุ่มอมไข่มีอย่างน้อย 7 ชนิดในร่างบัญชีของไทย จำนวนจริงยังไม่นิ่งเพราะบางชนิดอาจเป็นชนิดเดียวกัน และบางชนิดอาจแยกได้อีก",
  },
  {
    q: "ปลากัดมหาชัยดูอย่างไร?",
    a: "แก้มมีแถบเขียวอมฟ้า 2–3 ขีด ไม่มีสีแดงที่แก้มหรือหาง ตัวดำแวววาวมาก พบในน้ำกร่อยแถบป่าจาก สมุทรสาคร สมุทรปราการ และกรุงเทพฯ ฝั่งตะวันตก",
  },
  {
    q: "เลี้ยงปลากัดป่าเหมือนปลากัดบ้านไหม?",
    a: "หลักเดียวกันคือน้ำสะอาดและอยู่ตัวเดียว แต่ปลาป่ากระโดดเก่ง ต้องมีฝาปิดมีช่องอากาศ และควรเลือกจากคนเพาะที่บอกที่มาได้ ไม่ใช่ปลาจับจากธรรมชาติ",
  },
];

export default function Article() {
  return (
    <ArticleLayout article={article} toc={TOC} facts={FACTS} sources={SOURCES} faq={FAQ}>
      <p>
        คำว่าปลากัดป่าในไทยหมายถึงปลาหลายชนิด ไม่ใช่ปลากัดบ้านที่หลุดไปอยู่ในคลอง แต่ละชนิดมีถิ่นของตัวเอง
        และแยกได้ถ้ารู้ว่าต้องมองตรงไหน
      </p>

      <h2 id="two-groups">ก่อหวอดกับอมไข่</h2>
      <p>
        ปลากัดไทยแบ่งตามวิธีเลี้ยงลูกได้สองกลุ่ม กลุ่มก่อหวอดวางไข่ในรังฟองที่ผิวน้ำ ไข่ฟักในราว 2 วัน
        กลุ่มอมไข่ให้พ่อแม่อมไข่ไว้ในปาก 10–12 วัน
        <Cite id="prukudom-2026" /> กลุ่มอมไข่ไม่พบเหนือเส้นละติจูด 14.5 องศาเหนือ คือราวแนวสระบุรี
        <Cite id="panijpan-2020" />
      </p>
      <p>
        ปลากัดก่อหวอดในไทยแยกสายมาราว 14 ล้านปี และกลุ่มทางอีสานราว 7 ล้านปี
        <Cite id="phylogeography-2019" /> ต่างกันมานานขนาดนี้ จึงไม่ควรจับข้ามชนิดมาผสมกันเล่น
      </p>

      <h2 id="identify">ตารางดูชนิด</h2>
      <p>ดูตัวผู้ที่กางเหงือกเต็มที่ในแสงธรรมชาติ ตัวเมียและปลาที่เครียดสีซีดจนแยกแทบไม่ได้</p>
      <DataTable
        caption="ปลากัดก่อหวอด 5 ชนิดในไทย"
        columns={["ชนิด", "แก้ม", "หาง", "ตัว", "ยาว (ซม.)"]}
        rows={[
          [
            "ภาคกลาง (splendens)",
            "แถบแดงสองขีด",
            "แดงตั้งแต่ครึ่งหนึ่ง",
            "น้ำตาลเข้ม เงาน้อย",
            "3.7–4",
          ],
          [
            "ภาคใต้ (imbellis)",
            "แถบเขียวอมฟ้าสองขีด",
            "วงเสี้ยวแดงขอบดำบาง แดงไม่ถึง 20%",
            "น้ำตาลเข้ม เงาชัด",
            "2.7–3",
          ],
          [
            "บางคล้า (siamorientalis)",
            "แถบแดงสองขีด",
            "เหมือนชนิดภาคใต้",
            "ดำ เงาชัด",
            "2.7–3",
          ],
          [
            "มหาชัย (mahachaiensis)",
            "แถบเขียวอมฟ้า 2–3 ขีด",
            "ไม่มีแดง มีลายแฉกและจุดดำ",
            "ดำ เงามาก",
            "3.7–4",
          ],
          [
            "อีสาน (smaragdina)",
            "เกล็ดเขียวเต็มแผ่นปิดเหงือก",
            "ไม่มีแดง มีจุด",
            "น้ำตาลเข้ม",
            "3.7–4",
          ],
        ]}
      />
      <p>
        ข้อมูลทั้งตารางมาจากงานเดียวกัน
        <Cite id="panijpan-2020" /> ถ้าจำอะไรไม่ได้ ให้จำแค่แก้ม แดงสองขีดคือภาคกลางหรือบางคล้า เขียวฟ้าคือภาคใต้หรือมหาชัย
        เขียวเต็มแก้มคืออีสาน แล้วค่อยดูหาง
      </p>

      <h2 id="splendens">ปลากัดภาคกลาง</h2>
      <p>
        <em>Betta splendens</em> พบในภาคเหนือ กลาง ตะวันตก ตะวันออก และใต้ตอนบน
        <Cite id="panijpan-2020" />
        <Cite id="kowasupat-2014" /> เป็นต้นสายของปลากัดเลี้ยงทั่วโลก IUCN จัดเป็นมีแนวโน้มใกล้สูญพันธุ์
        <Cite id="fishbase" /> ร่างบัญชีของไทยจัดหนักกว่า คือใกล้สูญพันธุ์
        <Cite id="onep-2020" /> ประวัติและชีววิทยาอยู่ในหน้า{" "}
        <Link href="/articles/betta-splendens">ปลากัดไทย</Link>
      </p>

      <h2 id="imbellis">ปลากัดภาคใต้</h2>
      <p>
        <em>Betta imbellis</em> ในไทยพบทั่วภาคใต้ เช่น ภูเก็ต สุราษฎร์ธานี นครศรีธรรมราช และสงขลา
        <Cite id="monvises-2009" /> งานเก็บตัวอย่างพบใน 9 จังหวัด
        <Cite id="kowasupat-2014" /> อยู่ตามแอ่งน้ำ คู หนอง นา และที่น้ำกร่อยขึ้นถึงก็มี
        <Cite id="monvises-2009" />
        <Cite id="fishbase-imbellis" />
      </p>
      <p>
        ชื่อ imbellis แปลว่าไม่ชอบรบ แต่ตัวผู้ก็ยังกัดกันได้ IUCN จัดว่าไม่น่ากังวล
        <Cite id="fishbase-imbellis" /> ส่วนร่างบัญชีไทยบอกว่าข้อมูลไม่พอ
        <Cite id="onep-2020" />
      </p>

      <h2 id="smaragdina">ปลากัดอีสาน</h2>
      <Figure
        src="/images/photos/smaragdina-pair.jpg"
        alt="ปลากัดอีสานสองตัว ลำตัวแดงเข้ม มีเกล็ดเขียวเรียงเป็นแถว"
        caption="ปลากัดอีสาน (Betta smaragdina) คู่หนึ่ง เกล็ดเขียวขึ้นถึงแผ่นปิดเหงือก"
      />
      <p>
        <em>Betta smaragdina</em> เกล็ดเขียวเหมือนมรกตทั้งแก้มและตัว พบใน 19 จาก 20 จังหวัดอีสาน
        <Cite id="kowasupat-2014" /> และกาญจนบุรีตอนใต้
        <Cite id="panijpan-2020" /> บันทึกไว้ว่ายาวได้ถึง 7 ซม.
        <Cite id="fishbase-smaragdina" />
      </p>
      <p>
        งานดีเอ็นเอพบสายที่ซ่อนอยู่ข้างในอีกสามสายซึ่งยังไม่มีชื่อ รวมถึงสายหนึ่งจากบึงกาฬ
        <Cite id="kowasupat-2014" /> วันหนึ่งอาจถูกแยกเป็นชนิดใหม่
        ในตลาดมักใช้ชื่อปลากัดกีตาร์กับปลาจากแถบบึงโขงหลง แต่เรายังไม่เจอเอกสารวิชาการที่ยืนยันชื่อนี้
      </p>

      <h2 id="mahachaiensis">ปลากัดมหาชัย</h2>
      <p>
        <em>Betta mahachaiensis</em> ได้ชื่อเป็นชนิดใหม่ในปี 2555 จากปลาในสมุทรสาคร 28 จุดและกรุงเทพฯ ฝั่งตะวันตก 2 จุด
        อยู่ในป่าจาก และทำหวอดในน้ำที่ขังตามกาบจาก
        <Cite id="mahachai-2012" /> ภายหลังพบที่สมุทรปราการด้วย
        <Cite id="mahachai-2025" />
      </p>
      <p>
        น้ำที่อยู่เป็นน้ำกร่อย ความเค็มที่วัดได้มีตั้งแต่ 1.1–10.6 ส่วนในพัน
        <Cite id="mahachai-2012" /> ไปจนถึง 27 ในงานหลัง
        <Cite id="mahachai-2025" /> ปลากัดบ้านไม่ได้ต้องการน้ำแบบนี้
      </p>
      <p>
        ความหลากหลายทางพันธุกรรมต่ำ
        <Cite id="mahachai-2025" /> เพราะเมืองขยายจนถิ่นอยู่ถูกตัดเป็นหย่อม บัญชีของไทยจัดเป็นใกล้สูญพันธุ์อย่างยิ่งทั้งในปี 2548 และร่างปี 2563
        <Cite id="onep-2005" />
        <Cite id="onep-2020" /> IUCN ยังไม่ได้ประเมินชนิดนี้
        <Cite id="onep-2020" /> เว็บที่เขียนว่า CR ตาม IUCN จึงคลาดเคลื่อน
      </p>

      <h2 id="siamorientalis">ปลากัดบางคล้า</h2>
      <p>
        <em>Betta siamorientalis</em> ตั้งชื่อปี 2555 จากปลาในอำเภอบางคล้า ฉะเชิงเทรา พบต่อเนื่องถึงสระแก้ว ปราจีนบุรี
        พนัสนิคม และจังหวัดบันเตียเมียนเจยของกัมพูชา อยู่ตามนาข้าว ทุ่งหญ้า และริมน้ำที่มีพืชขึ้น
        <Cite id="siamorientalis-2012" />
      </p>
      <p>
        หน้าตาเหมือนเอาแก้มของปลาภาคกลางมาใส่ในหางของปลาภาคใต้ ร่างบัญชีไทยจัดเป็นมีแนวโน้มใกล้สูญพันธุ์
        <Cite id="onep-2020" />
      </p>

      <h2 id="mouthbrooders">ปลากัดอมไข่</h2>
      <p>
        หลายชนิดอยู่ตามลำธารบนเขาหรือป่าพรุ และพบแค่ไม่กี่จังหวัด ชื่อไทยและสถานะของไทยมาจากร่างบัญชีปี 2563
        <Cite id="onep-2020" />
      </p>
      <DataTable
        caption="ปลากัดอมไข่ในไทย"
        columns={["ชื่อไทย", "ชนิด", "พบที่", "สถานะ (ร่างไทย)"]}
        rows={[
          ["กัดภูเขาตะวันออก", <em key="a">B. prima</em>, "ชลบุรี ตราด สระแก้ว", "มีแนวโน้มใกล้สูญพันธุ์"],
          ["ปลากัดกระบี่", <em key="a">B. simplex</em>, "กระบี่เท่านั้น", "ใกล้สูญพันธุ์อย่างยิ่ง"],
          ["กัดน้ำแดง", <em key="a">B. pi</em>, "ป่าพรุนราธิวาส", "มีแนวโน้มใกล้สูญพันธุ์"],
          ["กัดภูเขา", <em key="a">B. pallida</em>, "นราธิวาส เกาะสมุย", "ในเล่มเดียวกันให้ไว้ไม่ตรงกัน"],
          ["กัดภูเขาสงขลา", <em key="a">B. ferox</em>, "หาดใหญ่", "มีแนวโน้มใกล้สูญพันธุ์"],
          ["ไม่พบชื่อไทย", <em key="a">B. apollon</em>, "ลำธารบนเขา นราธิวาส", "ข้อมูลไม่พอ"],
          ["กัดภูเขา", <em key="a">B. kuehnei</em>, "เรายังไม่มีข้อมูล", "มีแนวโน้มใกล้สูญพันธุ์"],
        ]}
      />
      <p>
        ถิ่นที่พบมาจากงานทบทวนของไทย
        <Cite id="monvises-2009" /> บางชนิดในตารางอาจถูกรวมกันในอนาคต งานดีเอ็นเอพบว่า <em>prima</em> กับ <em>pallida</em>{" "}
        และ <em>apollon</em> กับ <em>ferox</em> ใกล้กันมาก แต่ผู้วิจัยขอข้อมูลเพิ่มก่อนสรุป
        <Cite id="mouthbrooder-dna-2014" />
      </p>
      <Figure
        src="/images/photos/simplex-male.jpg"
        alt="ปลากัดกระบี่ตัวสีน้ำตาลแดง ครีบก้นและหางมีขอบดำ"
        caption="ปลากัดกระบี่ (Betta simplex) รุ่นลูกที่เพาะในที่เลี้ยง"
      />
      <p>
        ปลากัดกระบี่อยู่ในลำธารและแอ่งน้ำแถบเขาหินปูนของกระบี่จังหวัดเดียวในโลก ภัยหลักคือการเปลี่ยนที่ดิน
        การท่องเที่ยว และการจับไปขาย
        <Cite id="iucn-simplex" />
      </p>

      <h2 id="hybrids">ปลาป่าในตลาดเป็นของแท้ไหม</h2>
      <p>
        ดูจากหน้าตาอย่างเดียวยืนยันไม่ได้ แม้แต่ปลาในธรรมชาติเองก็มีเลือดปลาเลี้ยงปนแล้ว งานจีโนมพบสายเลือดปลาสวยงามในปลามหาชัยป่าสองจากสามแห่ง
        และในปลาภาคกลางป่าสามจากสี่แห่ง
        <Cite id="kwon-2022" /> ถึงอีกทีมที่สำรวจในไทยจะรายงานว่าไม่พบลูกผสมในธรรมชาติก็ตาม
        <Cite id="panijpan-2020" />
      </p>
      <Callout tone="warn" title="ถ้าอยากเลี้ยงปลากัดป่า">
        ซื้อปลาที่คนเพาะบอกชนิดและแหล่งที่มาได้ อย่าซื้อปลาจับจากธรรมชาติ อย่าผสมข้ามชนิดแล้วขายในชื่อปลาแท้
        และอย่าปล่อยปลาที่เลี้ยงไว้ลงแหล่งน้ำ แม้จะเป็นชนิดเดียวกับที่นั่น
      </Callout>
      <p>
        เรื่องน้ำใช้หลักเดียวกับปลากัดบ้าน เริ่มที่{" "}
        <Link href="/articles/betta-water">คุณภาพน้ำสำหรับปลากัด</Link> แล้วปรับตามถิ่นของชนิดที่เลี้ยง
      </p>
    </ArticleLayout>
  );
}
