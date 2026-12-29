"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ArrowUpRight, GraduationCap } from "lucide-react";
import { PARTNER_UNIVERSITIES, KOREA_UNIVERSITIES } from "@/data/site-data";

type FilterKey = "all" | "han-quoc" | "dai-loan";

export function UniversityShowcase() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const showTaiwan = filter === "all" || filter === "dai-loan";
  const showKorea = filter === "all" || filter === "han-quoc";

  return (
    <section id="truong-doi-tac" className="py-20 lg:py-24 bg-canvas border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight text-balance">
              Mạng lưới trường đại học đối tác
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed">
              Liên kết trực tiếp hơn 300 trường đại học, cao đẳng uy tín tại Hàn Quốc, Nhật Bản và Đài Loan — mở rộng cơ hội học bổng cho học viên.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-white border border-line self-start md:self-auto">
            {[
              { id: "all" as const, label: "Tất cả" },
              { id: "han-quoc" as const, label: "Hàn Quốc" },
              { id: "dai-loan" as const, label: "Đài Loan" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? "bg-navy-900 text-white"
                    : "text-muted hover:text-navy-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {showTaiwan && (
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="text-lg font-extrabold text-navy-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                  Trường Đại học nổi bật tại Đài Loan
                </h3>
                <Link
                  href="/du-hoc-dai-loan"
                  className="text-sm font-semibold text-orange-600 hover:text-orange-500 inline-flex items-center gap-1"
                >
                  Xem tất cả <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PARTNER_UNIVERSITIES.slice(0, filter === "dai-loan" ? 10 : 4).map((uni) => (
                  <Link
                    key={uni.id}
                    href={uni.href}
                    className="group flex flex-col bg-white rounded-2xl border border-line overflow-hidden hover:border-navy-900/25 hover:shadow-[0_12px_28px_rgba(5,61,36,0.08)] transition-all"
                  >
                    <div className="relative aspect-[16/10] bg-navy-50 overflow-hidden">
                      <Image
                        src={uni.image}
                        alt={uni.name}
                        fill
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-muted mb-2">
                          <span className="font-semibold text-navy-900">{uni.countryLabel}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-orange-500" />
                            {uni.city}
                          </span>
                        </div>
                        <h4 className="font-bold text-[15px] text-navy-900 leading-snug group-hover:text-orange-600 transition-colors line-clamp-2">
                          {uni.name}
                        </h4>
                        <p className="mt-1.5 text-xs text-muted line-clamp-2">
                          {uni.summary}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-semibold text-navy-900">
                        <span>{uni.type}</span>
                        <ArrowUpRight className="w-4 h-4 text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {showKorea && (
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="text-lg font-extrabold text-navy-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-navy-900" />
                  Trường Đại học & Cao đẳng đối tác tại Hàn Quốc
                </h3>
                <Link
                  href="/du-hoc-han-quoc"
                  className="text-sm font-semibold text-orange-600 hover:text-orange-500 inline-flex items-center gap-1"
                >
                  Xem danh sách <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {KOREA_UNIVERSITIES.slice(0, filter === "han-quoc" ? 12 : 6).map((uni) => (
                  <Link
                    key={uni.id}
                    href="/du-hoc-han-quoc"
                    className="group bg-white rounded-2xl border border-line p-5 hover:border-navy-900/25 hover:shadow-[0_10px_24px_rgba(5,61,36,0.06)] transition-all flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs mb-2">
                        <span className="inline-flex items-center gap-1 text-muted font-medium">
                          <MapPin className="w-3.5 h-3.5 text-orange-500" />
                          {uni.city}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-navy-50 text-navy-900 font-semibold">
                          {uni.program}
                        </span>
                      </div>
                      <h4 className="font-bold text-[15px] text-navy-900 group-hover:text-orange-600 transition-colors leading-snug">
                        {uni.name}
                      </h4>
                      <p className="text-xs text-muted mt-0.5">{uni.englishName}</p>
                      <p className="text-xs text-ink/80 mt-2.5 leading-relaxed">{uni.strength}</p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-line text-xs font-semibold text-navy-900">
                      <span className="inline-flex items-center gap-1.5 text-emerald-600">
                        <GraduationCap className="w-3.5 h-3.5" />
                        Đang nhận hồ sơ
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-orange-500 transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
