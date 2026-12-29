"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site-data";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-navy-950 text-white/85 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors whitespace-nowrap font-medium tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <a
              href={SITE_INFO.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>{SITE_INFO.email}</span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-white/65 truncate">
              <MapPin className="w-3.5 h-3.5 text-white/50 shrink-0" />
              <span className="truncate">{SITE_INFO.address}</span>
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={SITE_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition-colors whitespace-nowrap"
            >
              Facebook
            </a>
            <a
              href={SITE_INFO.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition-colors whitespace-nowrap"
            >
              TikTok
            </a>
            <a
              href={SITE_INFO.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 font-semibold transition-colors whitespace-nowrap"
            >
              Zalo tư vấn
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div
        className={`w-full transition-all duration-200 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(5,61,36,0.08)] border-line"
            : "bg-white border-line"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-line/80 flex items-center justify-center shrink-0">
              <Image
                src="/images/logo.png"
                alt={SITE_INFO.companyName}
                width={52}
                height={52}
                className="object-contain w-11 h-11"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block text-[17px] font-extrabold tracking-tight text-navy-900 group-hover:text-orange-500 transition-colors">
                SEOUL TOKYO
              </span>
              <span className="block text-[11px] font-medium text-muted tracking-wide uppercase">
                Giáo dục Quốc tế · STIE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-lg text-[14px] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "text-orange-500 bg-orange-50"
                      : "text-navy-900 hover:text-orange-500 hover:bg-navy-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Compact Desktop / CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/#tu-van"
              className="hidden sm:inline-flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-[0_6px_18px_rgba(240,128,32,0.28)] transition-all hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Đăng ký tư vấn</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-line text-navy-900 hover:bg-navy-50 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-line shadow-xl">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Điều hướng di động">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                    active
                      ? "bg-orange-50 text-orange-600"
                      : "text-navy-900 hover:bg-navy-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-line flex flex-col gap-2">
              <Link
                href="/#tu-van"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3 rounded-xl"
              >
                Đăng ký tư vấn miễn phí
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-line text-navy-900 font-semibold px-5 py-3 rounded-xl tabular-nums"
              >
                <Phone className="w-4 h-4 text-orange-500" />
                Gọi ngay: {SITE_INFO.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
