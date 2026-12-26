import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatThaiDate } from "@/lib/site";
import { getArticleOrThrow, type Article } from "@/lib/content";
import type { Source } from "@/lib/citations";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { Breadcrumb } from "@/components/breadcrumb";
import { SourceList } from "@/components/citations";
import { JsonLd } from "@/components/json-ld";
import { keepWords } from "@/components/keep-words";
import { PhotoCredit } from "@/components/photo-credit";
import { PhraseWrap } from "@/components/phrase-wrap";
import { TocNav, type TocItem } from "@/components/toc-nav";

export type Fact = { label: string; value: ReactNode };
type FaqItem = { q: string; a: string };

/**
 * โครงหน้าบทความแบบสารานุกรม: สารบัญซ้าย, เนื้อหา, กล่องข้อมูลลอยขวา
 * ตามด้วยคำถามที่พบบ่อย แหล่งอ้างอิง และหน้าที่ควรอ่านต่อ
 */
export function ArticleLayout({
  article,
  toc,
  facts,
  sources,
  faq,
  children,
}: {
  article: Article;
  toc: readonly TocItem[];
  /** แถวข้อมูลสรุปใต้ภาพ */
  facts?: readonly Fact[];
  sources: readonly Source[];
  faq?: readonly FaqItem[];
  children: ReactNode;
}) {
  const items: readonly TocItem[] = [
    ...toc,
    ...(faq ? [{ label: "คำถามที่พบบ่อย", id: "faq" }] : []),
    { label: "แหล่งอ้างอิง", id: "sources" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 pt-8 sm:px-8 lg:grid lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-14">
      <JsonLd data={articleJsonLd(article)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "หน้าแรก", path: "/" },
          { name: "บทความ", path: "/articles" },
          { name: article.title, path: `/articles/${article.slug}` },
        ])}
      />

      <nav aria-label="สารบัญ" className="hidden lg:block">
        <div className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto pt-1 pb-6">
          <p className="mb-3 font-heading font-semibold">ในหน้านี้</p>
          <TocNav items={items} />
        </div>
      </nav>

      <article className="min-w-0">
        <header>
          <Breadcrumb
            current={article.category}
            parent={{ label: "บทความ", href: "/articles" }}
          />
          <h1 className="mt-4 max-w-[44rem] text-3xl leading-snug font-bold sm:text-[2.6rem] sm:leading-[1.3]">
            <PhraseWrap text={article.title} />
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            แก้ไขล่าสุด{" "}
            <time dateTime={article.updated ?? article.date}>
              {formatThaiDate(article.updated ?? article.date)}
            </time>
            , อ่านราว {article.readMin} นาที
          </p>
        </header>

        <details className="mt-6 border-y border-border py-3 lg:hidden">
          <summary className="cursor-pointer font-heading font-semibold">สารบัญ</summary>
          <nav aria-label="สารบัญ" className="mt-3 pb-1">
            <TocNav items={items} />
          </nav>
        </details>

        <div className="article-prose mt-7">
          <Infobox article={article} facts={facts} />
          {keepWords(children)}
          {faq && <Faq items={faq} />}
          <SourceList sources={sources} />
        </div>

        <RelatedArticles slugs={article.related} />
      </article>
    </div>
  );
}

function Infobox({ article, facts }: { article: Article; facts?: readonly Fact[] }) {
  return (
    <aside
      aria-label="ข้อมูลโดยย่อ"
      className="mb-7 border border-border bg-surface text-[0.95rem] leading-normal sm:float-right sm:mt-1 sm:ml-8 sm:w-72"
    >
      <figure>
        <Image
          src={article.image}
          alt={article.imageAlt}
          width={576}
          height={432}
          preload
          sizes="(max-width: 640px) 100vw, 288px"
          className="aspect-[4/3] w-full object-cover"
        />
        <figcaption className="px-4 py-2.5 text-sm text-muted-foreground">
          {keepWords(article.imageAlt)}
          <PhotoCredit src={article.image} />
        </figcaption>
      </figure>
      {facts && (
        <dl className="border-t border-border px-4 py-1">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 border-b border-border py-2 last:border-b-0"
            >
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd>{keepWords(fact.value)}</dd>
            </div>
          ))}
        </dl>
      )}
    </aside>
  );
}

/**
 * คำถามที่พบบ่อย — ใช้ <details> เนทีฟ (เข้าถึงได้ฟรี ไม่ต้องใช้ JS) + ปล่อย FAQPage JSON-LD
 * จาก items ชุดเดียวกัน เพื่อให้ structured data ตรงกับสิ่งที่แสดงบนหน้าจริงเสมอ
 */
function Faq({ items }: { items: readonly FaqItem[] }) {
  return (
    <section aria-labelledby="faq">
      <h2 id="faq">คำถามที่พบบ่อย</h2>
      <div className="max-w-[44rem] border-t border-border">
        {items.map((it) => (
          <details key={it.q} className="border-b border-border py-3">
            <summary className="cursor-pointer font-semibold">{keepWords(it.q)}</summary>
            <p className="mt-2">{keepWords(it.a)}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqJsonLd(items)} />
    </section>
  );
}

function RelatedArticles({ slugs }: { slugs: readonly string[] }) {
  return (
    <nav aria-labelledby="related" className="mt-14 max-w-[44rem] border-t border-foreground pt-5">
      <h2 id="related" className="text-lg font-semibold">
        อ่านต่อ
      </h2>
      <ul className="mt-3 space-y-2">
        {slugs.map(getArticleOrThrow).map((a) => (
          <li key={a.slug}>
            <Link href={`/articles/${a.slug}`} className="link">
              {keepWords(a.title)}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/articles" className="link">
            บทความทั้งหมด
          </Link>
        </li>
      </ul>
    </nav>
  );
}
