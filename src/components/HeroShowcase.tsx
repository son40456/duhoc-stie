"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  Phone,
  CheckCircle2,
  Plane,
} from "lucide-react";
import { SITE_INFO } from "@/data/site-data";

const SLIDE_DURATION_MS = 6500;

const HERO_SLIDES = [
  {
    id: "han-quoc",
    num: "01",
    label: "Du học Hàn Quốc",
    shortLabel: "Hàn Quốc",
    routeCode: "ICN",
    routeCity: "Seoul · Busan",
    badge: "Thế mạnh số 1 · 146+ trường đối tác",
    titleLine1: "Chắp cánh ước mơ",
    titleHighlight: "Hàn Quốc",
    titleLine2: "vững bước tương lai",
    subtitle:
      "Hệ tiếng D4-1, Cao đẳng/Đại học D2-1 & D2-2, Thạc sĩ D2-3 E-Visa. Hợp tác trực tiếp 146+ trường uy tín tại Seoul, Gyeonggi, Busan và Daegu.",
    bgImage: "/images/korea-travel.png",
    stripImages: [
      { src: "/images/student-1.jpg", alt: "Tiễn học viên sang Hàn Quốc", label: "Xuất cảnh" },
      { src: "/images/korea-travel.png", alt: "Cảnh đẹp Hàn Quốc", label: "Hàn Quốc" },
      { src: "/images/news-chuseok.jpg", alt: "Văn hóa Hàn Quốc", label: "Văn hóa" },
    ],
    floatingStat: "146+",
    floatingLabel: "Trường đối tác",
    intake: "Kỳ T3 · T6 · T9 · T12",
    programs: "D4-1 · D2 · E-Visa",
    ctaHref: "/du-hoc-han-quoc",
    ctaLabel: "Xem 146+ trường Hàn Quốc",
  },
  {
    id: "nhat-ban",
    num: "02",
    label: "Du học Nhật Bản",
    shortLabel: "Nhật Bản",
    routeCode: "NRT",
    routeCity: "Tokyo · Osaka",
    badge: "Học bổng lên đến 100% học phí",
    titleLine1: "Bứt phá sự nghiệp",
    titleHighlight: "Nhật Bản",
    titleLine2: "chuẩn mực quốc tế",
    subtitle:
      "Môi trường giáo dục kỷ luật, công nghệ hàng đầu với 4 kỳ nhập học linh hoạt. Kết hợp lộ trình du học vừa học vừa làm và XKLĐ / Kỹ sư thu nhập tốt.",
    bgImage: "/images/banner-japan.png",
    stripImages: [
      { src: "/images/student-2.jpg", alt: "Học viên sang Nhật Bản", label: "Xuất cảnh" },
      { src: "/images/banner-japan.png", alt: "Du học Nhật Bản", label: "Nhật Bản" },
      { src: "/images/student-4.jpg", alt: "Đội ngũ STIE đồng hành", label: "Đồng hành" },
    ],
    floatingStat: "100%",
    floatingLabel: "Học bổng toàn phần",
    intake: "Kỳ T1 · T4 · T7 · T10",
    programs: "Nhật ngữ · Học bổng · XKLĐ",
    ctaHref: "/du-hoc-nhat-ban",
    ctaLabel: "Khám phá du học Nhật Bản",
  },
  {
    id: "dai-loan",
    num: "03",
    label: "Du học Đài Loan",
    shortLabel: "Đài Loan",
    routeCode: "TPE",
    routeCity: "Đài Bắc · Đài Trung",
    badge: "Xu hướng 2026 · Chi phí tối ưu",
    titleLine1: "Vươn tầm tri thức",
    titleHighlight: "Đài Loan",
    titleLine2: "rộng mở việc làm",
    subtitle:
      "Đầy đủ 5 hệ đào tạo: Ngôn ngữ, Hệ 1+4, Vừa học vừa làm, Đại học và Thạc sĩ. Bằng cấp quốc tế cùng cơ hội ở lại làm việc ngay sau tốt nghiệp.",
    bgImage: "/images/banner-taiwan.png",
    stripImages: [
      { src: "/images/tw-pccu.png", alt: "Đại học Văn hóa Trung Quốc", label: "PCCU" },
      { src: "/images/banner-taiwan.png", alt: "Du học Đài Loan", label: "Đài Loan" },
      { src: "/images/hero-campus.jpg", alt: "Học viên tại SEOUL TOKYO", label: "STIE" },
    ],
    floatingStat: "5 Hệ",
    floatingLabel: "Đào tạo linh hoạt",
    intake: "Kỳ T2 · T9",
    programs: "Hệ 1+4 · VHVL · Đại học",
    ctaHref: "/du-hoc-dai-loan",
    ctaLabel: "Khám phá du học Đài Loan",
  },
];

const MARQUEE_ITEMS = [
  "Korea Maritime & Ocean University",
  "Jeonbuk National University",
  "National Taipei University (NTPU)",
  "Chinese Culture University (PCCU)",
  "Myongji College Seoul",
  "Chaoyang University of Technology",
  "Kyungdong University",
  "Fo Guang University",
  "Eulji University",
  "Deh Yu College (DYHU)",
  "Ajou University",
  "Hoseo University",
];

export function HeroShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = HERO_SLIDES[index];

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(goNext, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [paused, goNext]);

  return (
    <section
      className="relative bg-navy-950 text-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-bleed Ken Burns backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 pointer-events-none"
        >
          <Image
            src={current.bgImage}
            alt={current.label}
            fill
            priority
            className="object-cover opacity-32"
            sizes="100vw"
          />
          {/* Cinematic multi-stop forest green scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#021a0f] via-[#032617]/90 to-[#032617]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#021a0f] via-transparent to-[#021a0f]/70" />
        </motion.div>
      </AnimatePresence>

      {/* Architectural grid + ambient brand lighting */}
      <div className="absolute inset-0 bg-navy-grid opacity-40 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute -top-36 right-[18%] w-[580px] h-[580px] rounded-full bg-orange-500/20 blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-12 -left-24 w-[460px] h-[460px] rounded-full bg-emerald-500/20 blur-[130px] pointer-events-none"
      />

      {/* Main Stage */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Monumental Copy & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-[13px] font-semibold text-white/95">
              <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
              <span>{current.badge}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <h1 className="text-[38px] sm:text-[52px] lg:text-[62px] font-extrabold tracking-[-0.03em] leading-[1.06]">
                  <span className="block">{current.titleLine1}</span>
                  <span className="block mt-1">
                    <span className="text-orange-400">{current.titleHighlight}</span>{" "}
                    <span className="text-white/95">{current.titleLine2}</span>
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                  {current.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/#tu-van"
                    className="group inline-flex items-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm sm:text-base px-7 py-4 rounded-2xl shadow-[0_14px_38px_rgba(240,128,32,0.42)] transition-all hover:-translate-y-0.5"
                  >
                    <span>Đăng ký tư vấn miễn phí</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    href={current.ctaHref}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/20 text-white font-semibold text-sm sm:text-base px-6 py-4 rounded-2xl transition-colors"
                  >
                    <span>{current.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Quick Trust & Hotline Line */}
                <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Thành lập từ 2018
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    1.000+ du học sinh
                  </span>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 font-bold text-orange-300 hover:text-orange-200 tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {SITE_INFO.phone}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Staggered 3-Strip Architectural Triptych */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[560px] py-4 sm:py-6">
              {/* Top Flight Route Pill + Slide Controls */}
              <div className="flex items-center justify-between gap-3 mb-4 px-1">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
                  <span className="text-xs font-extrabold tracking-wider text-white/80">
                    HAN
                  </span>
                  <span className="flex items-center gap-1 text-orange-400">
                    <span className="w-4 h-px bg-white/30" />
                    <Plane className="w-3.5 h-3.5 rotate-45" />
                    <span className="w-4 h-px bg-white/30" />
                  </span>
                  <span className="text-xs font-extrabold tracking-wider text-orange-400">
                    {current.routeCode}
                  </span>
                  <span className="hidden sm:inline text-xs text-white/60 pl-1 border-l border-white/15">
                    {current.routeCity}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Slide trước"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-orange-500 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Slide tiếp theo"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-orange-500 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Staggered 3 Vertical Capsule Photo Strips */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="grid grid-cols-12 gap-3 sm:gap-4 items-center"
                >
                  {/* Strip 1: Left (lower, rounded pill top/bottom) */}
                  <motion.div
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                    className="col-span-4 mt-10 sm:mt-14"
                  >
                    <div className="group relative aspect-[3/5.2] rounded-[999px] overflow-hidden border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.45)] bg-navy-900">
                      <Image
                        src={current.stripImages[0].src}
                        alt={current.stripImages[0].alt}
                        fill
                        priority
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 32vw, 180px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#021a0f]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-0 right-0 text-center text-[11px] font-bold uppercase tracking-wider text-white/95">
                        {current.stripImages[0].label}
                      </span>
                    </div>
                  </motion.div>

                  {/* Strip 2: Center Hero (tallest, elevated higher) */}
                  <motion.div
                    initial={{ opacity: 0, y: -28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 24 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="col-span-4 -mt-2 sm:-mt-4"
                  >
                    <div className="group relative aspect-[3/5.7] rounded-[999px] overflow-hidden border-2 border-orange-400/60 shadow-[0_32px_80px_rgba(0,0,0,0.55)] bg-navy-900">
                      <Image
                        src={current.stripImages[1].src}
                        alt={current.stripImages[1].alt}
                        fill
                        priority
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 34vw, 200px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#021a0f]/82 via-transparent to-transparent" />
                      <div className="absolute bottom-5 left-2 right-2 text-center">
                        <span className="inline-block px-2.5 py-1 rounded-full bg-orange-500 text-white text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                          {current.stripImages[1].label}
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Strip 3: Right (balanced mid offset) */}
                  <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="col-span-4 mt-5 sm:mt-8"
                  >
                    <div className="group relative aspect-[3/5.1] rounded-[999px] overflow-hidden border border-emerald-400/40 shadow-[0_24px_60px_rgba(0,0,0,0.45)] bg-navy-900">
                      <Image
                        src={current.stripImages[2].src}
                        alt={current.stripImages[2].alt}
                        fill
                        priority
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 32vw, 180px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#021a0f]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-0 right-0 text-center text-[11px] font-bold uppercase tracking-wider text-white/95">
                        {current.stripImages[2].label}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Floating Bottom Stat Badge */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="mt-5 sm:mt-0 sm:absolute sm:bottom-2 sm:right-2 bg-white text-navy-900 rounded-2xl px-4 py-2.5 shadow-[0_20px_48px_rgba(0,0,0,0.35)] border border-line inline-flex items-center gap-3 z-20"
              >
                <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div className="leading-tight">
                  <p className="text-base font-extrabold text-navy-900 tabular-nums">
                    {current.floatingStat}{" "}
                    <span className="text-xs font-semibold text-muted">
                      {current.floatingLabel}
                    </span>
                  </p>
                  <p className="text-[11px] font-semibold text-orange-600">
                    {current.programs}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Interactive Slide Selector Bar with Progress */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === index;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`relative text-left p-4 rounded-2xl border overflow-hidden transition-all cursor-pointer ${active
                  ? "bg-white/14 border-white/30 backdrop-blur-md"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`text-xs font-extrabold tabular-nums ${active ? "text-orange-400" : "text-white/55"
                      }`}
                  >
                    {slide.num}
                  </span>
                  <span className="text-[11px] font-medium text-white/65">
                    {slide.intake}
                  </span>
                </div>
                <p className={`text-sm font-bold ${active ? "text-white" : "text-white/80"}`}>
                  {slide.label}
                </p>
                <p className="text-xs text-white/60 mt-0.5 truncate">{slide.programs}</p>

                {/* Animated Progress Track */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
                  {active && (
                    <motion.div
                      key={`bar-${index}-${paused}`}
                      initial={{ width: "0%" }}
                      animate={{ width: paused ? "100%" : "100%" }}
                      transition={{
                        duration: paused ? 0.2 : SLIDE_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      className="h-full bg-orange-500"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Partner Marquee Ribbon */}
      <div className="relative border-t border-white/10 bg-[#02180e]/90 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold text-white/65 tracking-wide whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
