"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { SITE_INFO } from "@/data/site-data";

const HERO_SLIDES = [
  {
    id: "han-quoc",
    label: "Hàn Quốc",
    eyebrow: "Hệ tiếng D4-1 · D2-1/D2-2 · Thạc sĩ D2-3 E-Visa",
    titleTop: "Chinh phục tương lai tại",
    highlight: "Hàn Quốc",
    subtitle:
      "Kết nối trực tiếp hơn 100 trường Đại học & Cao đẳng tại Seoul, Gyeonggi, Busan, Daegu. Học bổng lên đến 100% học phí cho học viên đạt TOPIK.",
    image: "/images/korea-travel.png",
    ctaHref: "/du-hoc-han-quoc",
    ctaLabel: "Khám phá du học Hàn Quốc",
    intake: "Kỳ nhập học: T3 · T6 · T9 · T12",
    badgeStat: "100+ trường đối tác",
  },
  {
    id: "nhat-ban",
    label: "Nhật Bản",
    eyebrow: "Học bổng đến 100% · Vừa học vừa làm · XKLĐ / Kỹ sư",
    titleTop: "Mở rộng sự nghiệp tại",
    highlight: "Nhật Bản",
    subtitle:
      "Trải nghiệm môi trường giáo dục kỷ luật, công nghệ tiên tiến với 4 kỳ nhập học linh hoạt quanh năm và cơ hội việc làm bền vững sau tốt nghiệp.",
    image: "/images/banner-japan.png",
    ctaHref: "/du-hoc-nhat-ban",
    ctaLabel: "Khám phá du học Nhật Bản",
    intake: "Kỳ nhập học: T1 · T4 · T7 · T10",
    badgeStat: "Học bổng lên đến 100%",
  },
  {
    id: "dai-loan",
    label: "Đài Loan",
    eyebrow: "Hệ Ngôn ngữ · Hệ 1+4 · Vừa học vừa làm · Đại học & ThS",
    titleTop: "Vươn tầm quốc tế tại",
    highlight: "Đài Loan",
    subtitle:
      "Chi phí học tập dễ tiếp cận, bằng cấp chuẩn quốc tế và chính sách hỗ trợ sinh viên Việt Nam ở lại làm việc ngay sau khi tốt nghiệp.",
    image: "/images/banner-taiwan.png",
    ctaHref: "/du-hoc-dai-loan",
    ctaLabel: "Khám phá du học Đài Loan",
    intake: "Kỳ nhập học: T2 · T9",
    badgeStat: "12+ trường ĐH liên kết",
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
];

export function HeroShowcase() {
  const [index, setIndex] = useState(0);
  const current = HERO_SLIDES[index];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-navy-950 text-white overflow-hidden">
      {/* Full-bleed crossfading backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 pointer-events-none"
        >
          <Image
            src={current.image}
            alt={current.highlight}
            fill
            priority
            className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/60" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle architectural grid & ambient glow */}
      <div className="absolute inset-0 bg-navy-grid opacity-45 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-1/4 w-[620px] h-[620px] rounded-full bg-orange-500/18 blur-[140px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Monumental Typography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs sm:text-sm font-semibold text-white/95">
              <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Thành lập 2018 · {SITE_INFO.slogan}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-[-0.03em] leading-[1.06] text-balance">
                  {current.titleTop}{" "}
                  <span className="text-orange-400">{current.highlight}</span>
                </h1>

                <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                  {current.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/#tu-van"
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm sm:text-base px-7 py-4 rounded-2xl shadow-[0_14px_34px_rgba(240,128,32,0.38)] transition-all hover:-translate-y-0.5"
                  >
                    Đăng ký tư vấn miễn phí
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={current.ctaHref}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/18 backdrop-blur-sm border border-white/20 text-white font-semibold text-sm sm:text-base px-6 py-4 rounded-2xl transition-colors"
                  >
                    {current.ctaLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Destination Switcher inside Hero */}
            <div className="pt-5 border-t border-white/12">
              <div className="flex flex-wrap items-center gap-2.5">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === index;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setIndex(idx)}
                      className={`relative px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                        active
                          ? "text-navy-950"
                          : "text-white/75 hover:text-white bg-white/6 hover:bg-white/12 border border-white/10"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 bg-white rounded-xl"
                        />
                      )}
                      <span className="relative z-10">{slide.label}</span>
                    </button>
                  );
                })}
                <span className="ml-auto hidden sm:inline-flex items-center gap-1.5 text-xs text-white/65 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                  {current.intake}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Framed Photo Stack */}
          <div className="lg:col-span-5 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="relative aspect-[4/5] max-h-[500px] w-full rounded-[28px] overflow-hidden border border-white/18 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                  <Image
                    src={current.image}
                    alt={current.highlight}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1.5 rounded-full bg-navy-950/75 backdrop-blur-md border border-white/15 text-xs font-bold text-white inline-flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-orange-400" />
                      {current.badgeStat}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 space-y-3">
                    <p className="text-xs font-semibold text-orange-300 leading-snug">
                      {current.eyebrow}
                    </p>
                    <div className="bg-white/12 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 flex items-center gap-3">
                      <div className="relative w-14 h-11 rounded-xl overflow-hidden shrink-0 border border-white/25">
                        <Image
                          src="/images/hero-campus.jpg"
                          alt="Học viên SEOUL TOKYO"
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-white truncate">
                          1.000+ du học sinh xuất cảnh
                        </p>
                        <p className="text-[11px] text-white/75 truncate">
                          Đồng hành tận tâm từ Việt Nam tới trường
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Partner Marquee Ribbon */}
      <div className="relative border-t border-white/10 bg-navy-950/85 backdrop-blur-sm py-4 overflow-hidden">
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
