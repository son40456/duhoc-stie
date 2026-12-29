"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { STUDENT_GALLERY } from "@/data/site-data";

export function StudentGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const close = () => setSelectedIndex(null);
  const prev = () =>
    setSelectedIndex((i) =>
      i === null ? null : (i - 1 + STUDENT_GALLERY.length) % STUDENT_GALLERY.length
    );
  const next = () =>
    setSelectedIndex((i) => (i === null ? null : (i + 1) % STUDENT_GALLERY.length));

  return (
    <section className="py-20 lg:py-24 bg-white border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight text-balance">
              Khoảnh khắc xuất cảnh cùng học viên
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed">
              Mỗi tấm ảnh là một hành trình thật của du học sinh SEOUL TOKYO sẵn sàng vươn tới tương lai quốc tế.
            </p>
          </div>
          <p className="text-sm font-semibold text-navy-900">
            Nhấn vào ảnh để phóng to
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {STUDENT_GALLERY.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-navy-50 border border-line text-left cursor-pointer focus:outline-none"
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                <span className="inline-block px-2 py-0.5 rounded-md bg-orange-500/95 text-white text-[11px] font-bold mb-1.5">
                  {item.tag}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-white line-clamp-2 leading-snug">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh du học sinh"
          className="fixed inset-0 z-50 bg-navy-950/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Đóng"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Ảnh trước"
            className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div
            className="relative w-full max-w-4xl max-h-[85vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full aspect-[4/3] max-h-[75vh] rounded-2xl overflow-hidden bg-black/40">
              <Image
                src={STUDENT_GALLERY[selectedIndex].src}
                alt={STUDENT_GALLERY[selectedIndex].caption}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <p className="text-white text-sm sm:text-base font-medium text-center">
              {STUDENT_GALLERY[selectedIndex].caption}
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Ảnh tiếp theo"
            className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
