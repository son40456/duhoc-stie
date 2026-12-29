import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  MapPin,
  Mail,
  Award,
  Calendar,
} from "lucide-react";
import {
  SITE_INFO,
  STATS,
  PILLARS,
  ARTICLES,
  DESTINATIONS,
} from "@/data/site-data";
import { HeroShowcase } from "@/components/HeroShowcase";
import { ProgramExplorer } from "@/components/ProgramExplorer";
import { RoadmapInteractive } from "@/components/RoadmapInteractive";
import { UniversityShowcase } from "@/components/UniversityShowcase";
import { StudentGallery } from "@/components/StudentGallery";
import { ConsultationForm } from "@/components/ConsultationForm";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  const korea = DESTINATIONS[0];
  const japan = DESTINATIONS[1];
  const taiwan = DESTINATIONS[2];

  const featuredArticle = ARTICLES[0];
  const secondaryArticles = ARTICLES.slice(1, 5);

  return (
    <>
      {/* 1. CINEMATIC INTERACTIVE HERO + MARQUEE */}
      <HeroShowcase />

      {/* 2. ASYMMETRIC BENTO DESTINATION SHOWCASE */}
      <section className="py-20 lg:py-28 bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-[1.1] text-balance">
                Ba điểm đến chiến lược cho tương lai toàn cầu
              </h2>
              <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
                Tập trung chuyên sâu tại Hàn Quốc, Nhật Bản và Đài Loan — nơi chúng tôi có mạng lưới trường đối tác trực tiếp và đội ngũ hỗ trợ tận tâm.
              </p>
            </div>
            <Link
              href="/#chuong-trinh"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-orange-600 transition-colors shrink-0"
            >
              So sánh các hệ đào tạo <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
            {/* Large Primary Tile: Korea */}
            <ScrollReveal className="lg:col-span-7">
              <Link
                href={korea.href}
                className="group relative block h-[420px] lg:h-[540px] rounded-[28px] overflow-hidden border border-line bg-navy-900"
              >
                <Image
                  src={korea.image}
                  alt={korea.name}
                  fill
                  className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/35 to-transparent" />
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-orange-500 text-white text-xs font-bold">
                    {korea.accentLabel}
                  </span>
                  <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
                <div className="absolute bottom-7 left-7 right-7 space-y-3">
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {korea.name}
                  </h3>
                  <p className="text-sm sm:text-base text-white/80 max-w-xl leading-relaxed">
                    {korea.tagline}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {["Hệ tiếng D4-1", "CĐ & ĐH D2-1/D2-2", "Thạc sĩ D2-3 E-Visa"].map((pill) => (
                      <span
                        key={pill}
                        className="px-3 py-1 rounded-lg bg-white/15 backdrop-blur-sm text-white text-xs font-semibold border border-white/15"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </ScrollReveal>

            {/* Right Stacked Tiles: Japan + Taiwan */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-5 lg:gap-6">
              {[japan, taiwan].map((dest, i) => (
                <ScrollReveal key={dest.id} delay={0.08 * (i + 1)}>
                  <Link
                    href={dest.href}
                    className="group relative block h-[258px] rounded-[28px] overflow-hidden border border-line bg-navy-900"
                  >
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/40 to-transparent" />
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-bold">
                        {dest.accentLabel}
                      </span>
                      <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="text-2xl font-extrabold text-white tracking-tight">
                        {dest.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 mt-1 line-clamp-2 leading-relaxed">
                        {dest.tagline}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PROGRAM EXPLORER (with layoutId pill) */}
      <ProgramExplorer />

      {/* 4. EDITORIAL ABOUT + ARCHITECTURAL PILLARS */}
      <section className="py-20 lg:py-28 bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center mb-20">
            <ScrollReveal className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden border border-line shadow-[0_24px_60px_rgba(5,61,36,0.12)]">
                <Image
                  src="/images/about-team.jpg"
                  alt="Đội ngũ và học viên SEOUL TOKYO"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="sm:absolute sm:-bottom-6 sm:right-6 mt-4 sm:mt-0 bg-white rounded-2xl border border-line p-4 sm:p-5 flex items-center gap-4 shadow-[0_18px_42px_rgba(5,61,36,0.12)] max-w-sm">
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-orange-400 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-navy-900">{SITE_INFO.founder}</p>
                  <p className="text-xs text-muted leading-snug mt-0.5">{SITE_INFO.founderCredential}</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-[1.12] text-balance">
                Hơn 8 năm đồng hành cùng ước mơ du học Việt
              </h2>
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                Thành lập từ năm <strong className="text-navy-900">2018</strong>, SEOUL TOKYO là cầu nối tin cậy đưa hàng ngàn học viên đến học tập và phát triển tại Hàn Quốc, Nhật Bản và Đài Loan với phương châm{" "}
                <strong className="text-navy-900">“{SITE_INFO.slogan}”</strong>.
              </p>
              <div className="space-y-3 pt-1">
                {[
                  "Tư vấn lộ trình minh bạch, tối ưu tài chính gia đình",
                  "Đào tạo ngoại ngữ & luyện phỏng vấn 1-1 thực chiến",
                  "Đồng hành xuyên suốt từ khâu hồ sơ tới khi ổn định tại nước ngoài",
                ].map((text) => (
                  <div key={text} className="flex items-start gap-3 text-sm sm:text-base font-medium text-ink">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/gioi-thieu"
                  className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  Tìm hiểu câu chuyện SEOUL TOKYO
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Architectural hairline rows for Vision / Mission / Core Values */}
          <ScrollReveal className="border-t border-navy-900/15 divide-y divide-navy-900/15">
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.id}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4 flex items-baseline gap-4">
                  <span className="text-sm font-extrabold text-orange-500 tabular-nums">
                    0{i + 1}
                  </span>
                  <h3 className="text-2xl font-extrabold text-navy-900 tracking-tight">
                    {pillar.title}
                  </h3>
                </div>
                <p className="md:col-span-8 text-base text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 5. OVERSIZED TYPOGRAPHIC STATS BAND */}
      <section className="py-20 lg:py-24 bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-grid opacity-55 pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-orange-500/12 blur-[120px] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
            {STATS.map((stat, i) => (
              <ScrollReveal
                key={stat.label}
                delay={i * 0.06}
                className="py-6 lg:py-2 px-4 sm:px-8 text-center lg:text-left first:lg:pl-0 last:lg:pr-0"
              >
                <p className="text-5xl sm:text-6xl font-extrabold text-white tabular-nums tracking-tight">
                  {stat.value.replace("+", "")}
                  <span className="text-orange-400">+</span>
                </p>
                <p className="mt-3 text-base font-bold text-white">{stat.label}</p>
                <p className="mt-1 text-xs sm:text-sm text-white/65 leading-relaxed">
                  {stat.detail}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE 5-STEP ROADMAP */}
      <RoadmapInteractive />

      {/* 7. PARTNER UNIVERSITIES */}
      <UniversityShowcase />

      {/* 8. AUTHENTIC STUDENT DEPARTURE GALLERY */}
      <StudentGallery />

      {/* 9. EDITORIAL MAGAZINE NEWS */}
      <section className="py-20 lg:py-28 bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
                Tin tức &amp; Cẩm nang du học
              </h2>
              <p className="mt-3 text-base sm:text-lg text-muted">
                Cập nhật mới nhất về chính sách visa, học bổng và đời sống sinh viên quốc tế.
              </p>
            </div>
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:text-orange-500 shrink-0"
            >
              Xem tất cả bài viết <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <ScrollReveal className="lg:col-span-6">
              <Link
                href={`/tin-tuc/${featuredArticle.slug}`}
                className="group h-full bg-white rounded-[28px] border border-line overflow-hidden hover:border-navy-900/20 hover:shadow-[0_18px_48px_rgba(5,61,36,0.09)] transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-50">
                  <Image
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 text-xs mb-3">
                      <span className="px-2.5 py-1 rounded-md bg-orange-50 text-orange-600 font-bold">
                        {featuredArticle.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted">
                        <Calendar className="w-3.5 h-3.5" />
                        {featuredArticle.date}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-navy-900 leading-snug group-hover:text-orange-600 transition-colors">
                      {featuredArticle.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 group-hover:text-orange-600 transition-colors">
                    Đọc chi tiết <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4">
              {secondaryArticles.map((article, idx) => (
                <ScrollReveal key={article.slug} delay={idx * 0.05}>
                  <Link
                    href={`/tin-tuc/${article.slug}`}
                    className="group bg-white rounded-2xl border border-line p-4 hover:border-navy-900/20 hover:shadow-[0_12px_28px_rgba(5,61,36,0.06)] transition-all flex gap-4 items-center"
                  >
                    <div className="relative w-24 h-24 sm:w-32 sm:h-24 rounded-xl overflow-hidden bg-navy-50 shrink-0">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="128px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11px] mb-1.5">
                        <span className="font-bold text-orange-600">{article.categoryLabel}</span>
                        <span className="text-muted">• {article.date}</span>
                      </div>
                      <h3 className="font-bold text-sm sm:text-[15px] text-navy-900 leading-snug line-clamp-2 group-hover:text-orange-600 transition-colors">
                        {article.title}
                      </h3>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. DRAMATIC CONSULTATION CTA */}
      <section id="tu-van" className="py-20 lg:py-28 bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-grid opacity-55 pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-[520px] h-[520px] rounded-full bg-orange-500/22 blur-[140px] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                Sẵn sàng cất cánh cùng{" "}
                <span className="text-orange-400">SEOUL TOKYO</span>?
              </h2>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                Để lại thông tin để chuyên viên trực tiếp đánh giá hồ sơ, đề xuất trường phù hợp nhất và gửi bảng dự toán chi phí minh bạch cho gia đình bạn.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-3.5 text-white hover:text-orange-400 transition-colors"
                >
                  <span className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-orange-400" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/65">Hotline / Zalo</span>
                    <span className="block text-xl font-extrabold tabular-nums">{SITE_INFO.phone}</span>
                  </span>
                </a>
                <a
                  href={SITE_INFO.emailHref}
                  className="flex items-center gap-3.5 text-white hover:text-orange-400 transition-colors"
                >
                  <span className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-orange-400" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/65">Email</span>
                    <span className="block text-sm font-bold">{SITE_INFO.email}</span>
                  </span>
                </a>
                <div className="flex items-start gap-3.5 text-white">
                  <span className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-orange-400" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/65">Trụ sở Hải Phòng</span>
                    <span className="block text-sm font-semibold leading-snug">{SITE_INFO.address}</span>
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-7">
              <ConsultationForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
