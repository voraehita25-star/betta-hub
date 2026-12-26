import { sourceAnchor, type Source } from "@/lib/citations";

/** กันไม่ให้เลขอ้างอิงขึ้นบรรทัดใหม่แยกจากข้อความที่มันอ้างถึง */
const WORD_JOINER = "\u2060";

/**
 * สร้างคอมโพเนนต์ <Cite id="..."/> ที่ผูกกับแหล่งอ้างอิงของหน้านั้น
 * id พิมพ์ผิดจะไม่ผ่าน tsc และเลขอ้างอิงขยับเองเมื่อเพิ่มหรือสลับแหล่ง
 */
export function createCite<const T extends readonly Source[]>(sources: T) {
  return function Cite({ id }: { id: T[number]["id"] }) {
    const number = sources.findIndex((source) => source.id === id) + 1;
    return (
      <>
        {WORD_JOINER}
        <sup>
          <a href={`#${sourceAnchor(id)}`} aria-label={`แหล่งอ้างอิงที่ ${number}`}>
            [{number}]
          </a>
        </sup>
      </>
    );
  };
}

export function SourceList({ sources }: { sources: readonly Source[] }) {
  return (
    <section aria-labelledby="sources">
      <h2 id="sources">แหล่งอ้างอิง</h2>
      <ol className="text-[0.95rem] leading-relaxed">
        {sources.map((source) => (
          <li key={source.id} id={sourceAnchor(source.id)} className="scroll-mt-6 target:bg-surface">
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.title}
            </a>{" "}
            <span className="text-muted-foreground">{source.publisher}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
