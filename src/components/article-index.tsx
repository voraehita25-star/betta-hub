import Link from "next/link";
import { CATEGORIES, articlesInCategory } from "@/lib/content";

/** สารบัญทั้งเว็บ แยกตามหมวด — ใช้ร่วมหน้าแรกและหน้าบทความทั้งหมด */
export function ArticleIndex() {
  return (
    <div className="border-t border-foreground">
      {CATEGORIES.map((category) => (
        <section
          key={category}
          aria-label={category}
          className="grid gap-x-10 gap-y-4 border-b border-border py-7 md:grid-cols-[11rem_minmax(0,1fr)]"
        >
          <h3 className="text-lg font-bold">{category}</h3>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {articlesInCategory(category).map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/articles/${article.slug}`}
                  className="link font-heading text-lg leading-snug font-semibold"
                >
                  {article.title}
                </Link>
                <p className="mt-1 leading-relaxed text-muted-foreground">{article.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
