"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Wallet,
  GraduationCap,
  ArrowUpRight,
  X,
  LayoutGrid,
  List,
  Building2,
  ExternalLink,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import rawUniversities from "@/data/korea-universities.json";

export interface KoreaUniversityRecord {
  slug: string;
  name: string;
  address: string;
  city: string;
  region: string;
  type: string;
  degree: string;
  tuition: string;
  badge: string;
  image: string;
  sourceUrl: string;
}

const UNIVERSITIES = rawUniversities as KoreaUniversityRecord[];

const REGIONS = [
  "Tất cả",
  "Seoul",
  "Gyeonggi & Incheon",
  "Busan & Gyeongsang",
  "Daejeon & Chungcheong",
  "Daegu & Miền Trung",
  "Gwangju & Jeolla",
  "Gangwon",
];

const TYPES = ["Tất cả", "Đại học", "Cao đẳng", "Viện nghiên cứu"];

const PAGE_SIZE = 18;

function splitTitle(full: string): { primary: string; subtitle: string } {
  const sep = full.match(/\s[–—-]\s|:\s/);
  if (!sep || sep.index === undefined) return { primary: full, subtitle: "" };
  return {
    primary: full.slice(0, sep.index).trim(),
    subtitle: full.slice(sep.index + sep[0].length).trim(),
  };
}

function UniversityImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 flex flex-col items-center justify-center p-4 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-orange-400 mb-2">
          <Building2 className="w-6 h-6" />
        </div>
        <span className="text-xs font-bold text-white/85 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

export function KoreaUniversityDirectory() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("Tất cả");
  const [uniType, setUniType] = useState("Tất cả");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<KoreaUniversityRecord | null>(null);

  const regionCounts = useMemo(() => {
    const map: Record<string, number> = { "Tất cả": UNIVERSITIES.length };
    for (const u of UNIVERSITIES) {
      map[u.region] = (map[u.region] ?? 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UNIVERSITIES.filter((u) => {
      const matchRegion = region === "Tất cả" || u.region === region;
      const matchType = uniType === "Tất cả" || u.type === uniType;
      const matchQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q) ||
        u.address.toLowerCase().includes(q) ||
        u.tuition.toLowerCase().includes(q) ||
        u.region.toLowerCase().includes(q);
      return matchRegion && matchType && matchQuery;
    });
  }, [query, region, uniType]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const resetFilters = () => {
    setQuery("");
    setRegion("Tất cả");
    setUniType("Tất cả");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section
      id="danh-sach-truong"
      className="py-16 lg:py-24 bg-canvas border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Quick Metrics */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200/70 text-orange-600 text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Dữ liệu trực tiếp từ stie.edu.vn/danh-sach-truong
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-[1.1] text-balance">
              Danh sách {UNIVERSITIES.length} trường Đại học &amp; Cao đẳng Hàn Quốc
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed">
              Tra cứu nhanh theo khu vực, bậc đào tạo, học phí và xem chi tiết từng ngôi trường để lựa chọn điểm đến phù hợp nhất.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-white rounded-2xl border border-line px-4 py-3 text-center">
              <p className="text-2xl font-extrabold text-navy-900 tabular-nums">
                {UNIVERSITIES.length}
              </p>
              <p className="text-[11px] font-medium text-muted">Trường đối tác</p>
            </div>
            <div className="bg-white rounded-2xl border border-line px-4 py-3 text-center">
              <p className="text-2xl font-extrabold text-orange-500 tabular-nums">
                {regionCounts["Seoul"] ?? 0}
              </p>
              <p className="text-[11px] font-medium text-muted">Tại Seoul</p>
            </div>
            <div className="bg-white rounded-2xl border border-line px-4 py-3 text-center">
              <p className="text-2xl font-extrabold text-emerald-600 tabular-nums">
                {UNIVERSITIES.filter((u) => u.tuition !== "Liên hệ nhận bảng phí").length}
              </p>
              <p className="text-[11px] font-medium text-muted">Có học phí KRW</p>
            </div>
          </div>
        </div>

        {/* Control Toolbar */}
        <div className="bg-white rounded-3xl border border-line p-4 sm:p-5 shadow-[0_10px_30px_rgba(5,61,36,0.04)] mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 md:items-center">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Tìm tên trường, thành phố (Seoul, Busan, Incheon...), địa chỉ..."
                aria-label="Tìm kiếm trường đại học Hàn Quốc"
                className="w-full h-12 pl-11 pr-4 rounded-2xl border border-line bg-canvas text-sm text-ink placeholder:text-muted/65 focus:bg-white focus:border-navy-900 outline-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <select
                value={uniType}
                onChange={(e) => {
                  setUniType(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Lọc theo loại trường"
                className="h-12 px-4 rounded-2xl border border-line bg-canvas text-sm font-semibold text-navy-900 focus:bg-white focus:border-navy-900 outline-none cursor-pointer"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t === "Tất cả" ? "Tất cả loại trường" : t}
                  </option>
                ))}
              </select>

              <div className="inline-flex p-1 rounded-2xl bg-canvas border border-line">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Xem dạng lưới"
                  className={`h-10 w-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-navy-900 text-white"
                      : "text-muted hover:text-navy-900"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="Xem dạng danh sách"
                  className={`h-10 w-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "bg-navy-900 text-white"
                      : "text-muted hover:text-navy-900"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Region pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {REGIONS.map((r) => {
              const active = r === region;
              const count = regionCounts[r] ?? 0;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRegion(r);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer inline-flex items-center gap-1.5 border ${
                    active
                      ? "bg-navy-900 text-white border-navy-900 shadow-sm"
                      : "bg-canvas text-navy-900/80 border-line hover:border-navy-900/30 hover:text-navy-900"
                  }`}
                >
                  <span>{r}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-md tabular-nums ${
                      active ? "bg-white/15 text-white" : "bg-white text-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result summary */}
        <div className="flex items-center justify-between gap-4 mb-6 text-sm text-muted">
          <p>
            Hiển thị{" "}
            <strong className="text-navy-900 tabular-nums">
              {visibleItems.length}
            </strong>{" "}
            /{" "}
            <strong className="text-navy-900 tabular-nums">
              {filtered.length}
            </strong>{" "}
            trường phù hợp
            {region !== "Tất cả" ? ` tại ${region}` : ""}
          </p>
          {(query || region !== "Tất cả" || uniType !== "Tất cả") && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-500 font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Đặt lại bộ lọc
            </button>
          )}
        </div>

        {/* Empty state */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-line p-14 text-center space-y-3">
            <Building2 className="w-10 h-10 text-muted/50 mx-auto" />
            <h3 className="text-lg font-extrabold text-navy-900">
              Chưa tìm thấy trường khớp từ khóa
            </h3>
            <p className="text-sm text-muted max-w-md mx-auto">
              Thử đổi từ khóa ngắn hơn (ví dụ: “Seoul”, “Busan”, “Ajou”, “Kyung”) hoặc đặt lại bộ lọc để xem toàn bộ {UNIVERSITIES.length} trường.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 inline-flex items-center gap-2 bg-navy-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Xem tất cả trường
            </button>
          </div>
        ) : viewMode === "grid" ? (
          /* GRID VIEW */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((uni) => {
              const { primary, subtitle } = splitTitle(uni.name);
              return (
                <article
                  key={uni.slug}
                  onClick={() => setSelected(uni)}
                  className="group bg-white rounded-[24px] border border-line overflow-hidden hover:border-navy-900/25 hover:shadow-[0_18px_42px_rgba(5,61,36,0.09)] transition-all duration-300 flex flex-col cursor-pointer"
                >
                  {/* Visual Cover */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy-50">
                    <UniversityImage
                      src={uni.image}
                      alt={primary}
                      className="group-hover:scale-[1.05] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-navy-950/15" />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-navy-950/80 backdrop-blur-md text-white text-[11px] font-bold">
                        {uni.region}
                      </span>
                      {uni.badge && (
                        <span className="px-2.5 py-1 rounded-lg bg-orange-500 text-white text-[11px] font-bold shadow-sm">
                          {uni.badge}
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/95 bg-black/35 backdrop-blur-sm px-2.5 py-1 rounded-md">
                        <GraduationCap className="w-3.5 h-3.5 text-orange-400" />
                        {uni.type}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-[17px] font-extrabold text-navy-900 leading-snug group-hover:text-orange-600 transition-colors line-clamp-2">
                        {primary}
                      </h3>
                      {subtitle && (
                        <p className="text-xs text-muted mt-1 line-clamp-2 leading-relaxed">
                          {subtitle}
                        </p>
                      )}

                      <div className="mt-4 space-y-2">
                        <div className="flex items-start gap-2 text-xs text-ink/80">
                          <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{uni.address}</span>
                        </div>
                        <div className="flex items-start gap-2 text-xs">
                          <Wallet className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="font-semibold text-emerald-700 line-clamp-2">
                            {uni.tuition}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-line flex items-center justify-between gap-3">
                      <span className="text-xs font-bold text-navy-900 group-hover:text-orange-600 inline-flex items-center gap-1 transition-colors">
                        Xem chi tiết trường
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[11px] font-medium text-muted truncate max-w-[120px]">
                        {uni.city}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* LIST VIEW */
          <div className="space-y-3">
            {visibleItems.map((uni) => {
              const { primary, subtitle } = splitTitle(uni.name);
              return (
                <article
                  key={uni.slug}
                  onClick={() => setSelected(uni)}
                  className="group bg-white rounded-2xl border border-line p-4 sm:p-5 hover:border-navy-900/25 hover:shadow-[0_12px_28px_rgba(5,61,36,0.06)] transition-all flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 cursor-pointer"
                >
                  <div className="relative w-full sm:w-36 h-28 sm:h-24 rounded-xl overflow-hidden bg-navy-50 shrink-0">
                    <UniversityImage src={uni.image} alt={primary} />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-navy-50 text-navy-900 font-bold">
                        {uni.region}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-canvas text-muted font-semibold">
                        {uni.type}
                      </span>
                      {uni.badge && (
                        <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 font-bold">
                          {uni.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-navy-900 group-hover:text-orange-600 transition-colors leading-snug">
                      {primary}
                    </h3>
                    {subtitle && (
                      <p className="text-xs text-muted line-clamp-1">{subtitle}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-ink/80">
                        <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        <span className="truncate max-w-xs">{uni.city}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                        <Wallet className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        {uni.tuition}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-navy-900 group-hover:text-orange-600 self-start sm:self-center">
                    Chi tiết <ArrowUpRight className="w-4 h-4" />
                  </span>
                </article>
              );
            })}
          </div>
        )}

        {/* Load more */}
        {hasMore && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="px-7 py-3.5 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm transition-colors shadow-sm cursor-pointer"
            >
              Xem thêm ({Math.min(PAGE_SIZE, filtered.length - visibleCount)} trường)
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filtered.length)}
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-orange-50 border border-line hover:border-orange-300 text-navy-900 hover:text-orange-600 font-semibold text-sm transition-colors cursor-pointer"
            >
              Hiển thị tất cả {filtered.length} trường
            </button>
          </div>
        )}
      </div>

      {/* Quick-View Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-line"
            >
              <div className="relative aspect-[16/9] bg-navy-900 overflow-hidden">
                <UniversityImage src={selected.image} alt={selected.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Đóng chi tiết trường"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-navy-950/70 hover:bg-navy-950 text-white flex items-center justify-center cursor-pointer backdrop-blur-sm"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-lg bg-white/15 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                    {selected.region}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-white/15 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                    {selected.type}
                  </span>
                  {selected.badge && (
                    <span className="px-3 py-1 rounded-lg bg-orange-500 text-white text-xs font-bold">
                      {selected.badge}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-navy-900 leading-snug">
                    {selected.name}
                  </h3>
                </div>

                <div className="space-y-3 bg-canvas rounded-2xl border border-line p-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-muted uppercase">Địa chỉ tại Hàn Quốc</p>
                      <p className="font-medium text-ink mt-0.5">{selected.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3 border-t border-line">
                    <Wallet className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-muted uppercase">Học phí tham khảo</p>
                      <p className="font-bold text-emerald-700 mt-0.5">{selected.tuition}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3 border-t border-line">
                    <GraduationCap className="w-4 h-4 text-navy-800 shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-muted uppercase">Chương trình tuyển sinh</p>
                      <p className="font-medium text-ink mt-0.5">{selected.degree}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="#tu-van"
                    onClick={() => setSelected(null)}
                    className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-colors"
                  >
                    Tư vấn học bổng trường này
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={selected.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-line hover:border-navy-900/40 text-navy-900 font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors bg-white"
                  >
                    Xem bài gốc STIE
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
