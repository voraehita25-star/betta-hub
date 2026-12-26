import Image from "next/image";
import Link from "next/link";
import { keepWords } from "@/components/keep-words";
import { CATEGORIES, articlesInCategory } from "@/lib/content";

/** สารบัญทั้งเว็บ แยกตามหมวด — ใช้ร่วมหน้าแรกและหน้าบทความทั้งหมด */
export function ArticleIndex() {
  return (
    <div className="border-t border-foreground">
      {CATEGORIES.map((category) => (
        <section
          key={category}
          aria-label={category}
          className="grid gap-x-10 gap-y-5 border-b border-border py-7 md:grid-cols-[8rem_minmax(0,1fr)]"
        >
          <h3 className="text-lg font-bold">{category}</h3>
          <ul className="grid gap-x-10 gap-y-7 lg:grid-cols-2">
            {articlesInCategory(category).map((article) => (
              <li key={article.slug} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
                <Image
                  src={article.image}
                  alt=""
                  width={224}
                  height={224}
                  sizes="112px"
                  className="mt-1 aspect-square w-full object-cover"
                />
                <div>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="link font-heading text-lg leading-snug font-semibold text-pretty"
                  >
                    {keepWords(article.title)}
                  </Link>
                  <p className="mt-1.5 leading-relaxed text-pretty text-muted-foreground">{keepWords(article.excerpt)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
