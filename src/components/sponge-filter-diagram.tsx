const DIAGRAM_LABEL =
  "ภาพวาดการต่อ: กรองฟองน้ำอยู่ในตู้ สายลมขึ้นพ้นขอบตู้ ผ่านเช็ควาล์วที่ลูกศรชี้เข้าตู้ วาล์วหรี่ลม แล้วลงไปที่ปั๊มลมซึ่งวางต่ำกว่าขอบตู้ สายไฟหย่อนต่ำกว่าเต้ารับ";

/** ภาพวาดลำดับการต่อกรองฟองน้ำ เช็ควาล์ว วาล์วหรี่ลม และปั๊มลม */
export function SpongeFilterDiagram() {
  return (
    <figure className="my-7 max-w-[30rem]">
      <svg
        viewBox="0 0 400 290"
        role="img"
        aria-label={DIAGRAM_LABEL}
        className="w-full fill-foreground text-[14px]"
      >
        <rect x="11" y="80" width="168" height="149" className="fill-link/15" />
        <path d="M10 60V230H180V60" className="fill-none stroke-foreground" strokeWidth="2" />

        <rect x="76" y="108" width="12" height="58" className="fill-muted-foreground" />
        <rect x="50" y="165" width="64" height="50" rx="4" />
        <path d="M50 178H114M50 190H114M50 202H114" className="stroke-background/60" strokeWidth="2" />
        <g className="fill-background stroke-link" strokeWidth="1.5">
          <circle cx="82" cy="100" r="4" />
          <circle cx="75" cy="90" r="3" />
          <circle cx="88" cy="88" r="3.5" />
        </g>

        <path
          d="M88 150H92Q98 150 98 144V46Q98 34 110 34H318Q330 34 330 46V190"
          className="fill-none stroke-link"
          strokeWidth="4"
        />

        <rect x="203" y="24" width="34" height="20" rx="3" className="fill-background stroke-betta" strokeWidth="2" />
        <path d="M209 34L219 28V32H231V36H219V40Z" className="fill-betta" />
        <rect x="274" y="26" width="20" height="16" rx="2" />
        <path d="M284 26V14M277 14H291" className="stroke-foreground" strokeWidth="3" />

        <rect x="296" y="190" width="68" height="40" rx="5" />
        <path
          d="M364 212Q374 212 374 224V248Q374 258 383 258Q392 258 392 248V148"
          className="fill-none stroke-muted-foreground"
          strokeWidth="2.5"
        />
        <rect x="383" y="126" width="16" height="22" rx="2" className="fill-muted-foreground" />

        <text x="150" y="22" textAnchor="middle">สายลม</text>
        <text x="188" y="62" className="fill-betta font-semibold">เช็ควาล์ว</text>
        <text x="188" y="80">ลูกศรชี้เข้าตู้</text>
        <text x="288" y="62" textAnchor="middle">วาล์วหรี่ลม</text>
        <text x="330" y="215" textAnchor="middle" className="fill-background">ปั๊มลม</text>
        <text x="399" y="118" textAnchor="end">เต้ารับ</text>
        <text x="95" y="250" textAnchor="middle">กรองฟองน้ำในตู้</text>
        <text x="399" y="280" textAnchor="end">สายไฟหย่อนต่ำกว่าเต้ารับ</text>
      </svg>
      <figcaption className="mt-2 text-sm text-muted-foreground">
        ลมวิ่งจากปั๊มผ่านวาล์วหรี่ลมและเช็ควาล์วเข้าตู้ ลำดับเดียวกับขั้นตอนด้านล่าง
      </figcaption>
    </figure>
  );
}
