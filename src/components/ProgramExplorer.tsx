"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Calendar, Clock, GraduationCap } from "lucide-react";
import { DESTINATIONS } from "@/data/site-data";

export function ProgramExplorer() {
  const [activeId, setActiveId] = useState<"han-quoc" | "nhat-ban" | "dai-loan">("han-quoc");
  const active = DESTINATIONS.find((d) => d.id === activeId) ?? DESTINATIONS[0];

  return (
    <section id="chuong-trinh" className="py-20 lg:py-24 bg-white border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight text-balance">
              Chương trình du học trọng điểm
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed">
              Lộ trình được thiết kế bài bản theo từng quốc gia, phù hợp năng lực học tập và mục tiêu nghề nghiệp của học viên Việt Nam.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Chọn quốc gia du học"
            className="inline-flex p-1.5 rounded-2xl bg-navy-50 border border-line self-start lg:self-auto"
          >
            {DESTINATIONS.map((dest) => {
              const isSelected = dest.id === activeId;
              return (
                <button
                  key={dest.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(dest.id)}
                  className={`relative px-4 sm:px-6 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "text-white"
                      : "text-navy-900/75 hover:text-navy-900"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="program-explorer-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-navy-900 rounded-xl shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{dest.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            {/* Destination featured overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-line bg-canvas">
              <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px]">
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-bold mb-2">
                      {active.accentLabel}
                    </span>
                    <h3 className="text-2xl font-extrabold text-white tracking-tight">
                      {active.name}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-lg font-bold text-navy-900 leading-snug">
                    {active.tagline}
                  </p>
                  <p className="mt-3 text-muted leading-relaxed">
                    {active.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {active.keyHighlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={active.href}
                    className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
                  >
                    Xem chi tiết {active.shortName}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/#tu-van"
                    className="inline-flex items-center gap-2 border border-navy-900/15 hover:border-orange-500 hover:text-orange-600 text-navy-900 font-semibold text-sm px-5 py-3 rounded-xl transition-colors bg-white"
                  >
                    Nhận tư vấn học phí
                  </Link>
                </div>
              </div>
            </div>

            {/* Pathway rows */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {active.programs.map((program) => (
                <div
                  key={program.id}
                  className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6 hover:border-navy-900/25 hover:shadow-[0_12px_32px_rgba(5,61,36,0.06)] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      {program.code && (
                        <span className="px-2.5 py-1 rounded-lg bg-navy-50 text-navy-900 text-xs font-bold">
                          {program.code}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                        <Clock className="w-3.5 h-3.5 text-orange-500" />
                        {program.duration}
                      </span>
                    </div>
                    <h4 className="text-lg font-extrabold text-navy-900 tracking-tight">
                      {program.title}
                    </h4>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {program.summary}
                    </p>

                    <div className="mt-4 pt-4 border-t border-line space-y-2 text-xs text-ink">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-navy-700 shrink-0" />
                        <span>
                          <strong className="font-semibold">Kỳ nhập học:</strong> {program.intake}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <GraduationCap className="w-3.5 h-3.5 text-navy-700 shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-semibold">Điều kiện:</strong> {program.requirement}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-line flex flex-wrap gap-1.5">
                    {program.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-600"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
