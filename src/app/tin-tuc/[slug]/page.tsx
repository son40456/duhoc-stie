import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { ARTICLES } from "@/data/site-data";
import { ConsultationForm } from "@/components/ConsultationForm";

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Không tìm thấy bài viết" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="bg-canvas py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/tin-tuc"
          className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-orange-600 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại Tin tức &amp; Cẩm nang
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 bg-white rounded-3xl border border-line overflow-hidden">
            <div className="relative aspect-[16/9] bg-navy-50">
              <Image
                src={article.image}
                alt={article.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>
            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-md bg-orange-50 text-orange-600 font-bold">
                  {article.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-muted">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-1 text-muted">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-navy-900 leading-tight tracking-tight">
                {article.title}
              </h1>

              <p className="text-base sm:text-lg font-medium text-ink/85 leading-relaxed border-l-2 border-orange-500 pl-4">
                {article.excerpt}
              </p>

              <div className="space-y-4 text-base text-muted leading-relaxed">
                {article.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <ConsultationForm compact />

            <div className="bg-white rounded-3xl border border-line p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-navy-900">Bài viết liên quan</h2>
              <div className="space-y-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/tin-tuc/${item.slug}`}
                    className="group flex gap-3 items-start"
                  >
                    <div className="relative w-20 h-16 rounded-lg overflow-hidden bg-navy-50 shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-orange-600">{item.categoryLabel}</p>
                      <h3 className="text-sm font-bold text-navy-900 line-clamp-2 group-hover:text-orange-600 transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
