"use client";

import { Phone, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <a
        href={SITE_INFO.zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Zalo tư vấn"
        className="group flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white px-4 py-2.5 rounded-full shadow-[0_8px_24px_rgba(5,61,36,0.28)] transition-all hover:-translate-y-0.5 text-sm font-semibold"
      >
        <MessageCircle className="w-4 h-4 text-orange-400" />
        <span className="hidden sm:inline">Zalo tư vấn</span>
      </a>
      <a
        href={SITE_INFO.phoneHref}
        aria-label={`Gọi hotline ${SITE_INFO.phone}`}
        className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-full shadow-[0_10px_28px_rgba(240,128,32,0.38)] transition-all hover:-translate-y-0.5 text-sm font-bold tabular-nums"
      >
        <Phone className="w-4 h-4" />
        <span>{SITE_INFO.phone}</span>
      </a>
    </div>
  );
}
