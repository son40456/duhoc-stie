"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, ArrowRight } from "lucide-react";
import { ARTICLES } from "@/data/site-data";

export function NewsDirectory() {
  const [category, setCategory] = useState<"all" | "han-quoc" | "nhat-ban" | "dai-loan">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      const matchCat = category === "all" || a.category === category;
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap p-1 rounded-xl bg-white border border-line gap-1">
          {[
            { id: "all" as const, label: "Tất cả" },
            { id: "han-quoc" as const, label: "Hàn Quốc" },
            { id: "nhat-ban" as const, label: "Nhật Bản" },
            { id: "dai-loan" as const, label: "Đài Loan" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                category === tab.id
                  ? "bg-navy-900 text-white"
                  : "text-muted hover:text-navy-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài viết, học bổng, trường..."
            aria-label="Tìm kiếm bài viết"
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-line bg-white text-sm text-ink placeholder:text-muted/65 focus:border-navy-900 outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-line p-12 text-center">
          <p className="font-bold text-navy-900">Không tìm thấy bài viết phù hợp.</p>
          <p className="text-sm text-muted mt-1">Thử từ khóa khác hoặc chọn “Tất cả”.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/tin-tuc/${article.slug}`}
              className="group bg-white rounded-2xl border border-line overflow-hidden hover:border-navy-900/25 hover:shadow-[0_12px_28px_rgba(5,61,36,0.08)] transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-navy-50 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 text-xs mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-orange-50 text-orange-600 font-bold">
                      {article.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                  </div>
                  <h2 className="font-extrabold text-base text-navy-900 leading-snug group-hover:text-orange-600 transition-colors line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-sm text-muted mt-2 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 group-hover:text-orange-600">
                  Đọc chi tiết <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
