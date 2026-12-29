import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, GraduationCap, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { DESTINATIONS } from "@/data/site-data";
import { KoreaUniversityDirectory } from "@/components/KoreaUniversityDirectory";
import { ConsultationForm } from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Du học Hàn Quốc — Danh sách 146+ Trường Đối Tác",
  description:
    "Khám phá hơn 146 trường Đại học & Cao đẳng Hàn Quốc đối tác của SEOUL TOKYO: thông tin khu vực, học phí KRW, chương trình D4-1, D2-1/D2-2, Thạc sĩ D2-3 E-Visa.",
};

export default function KoreaPage() {
  const korea = DESTINATIONS.find((d) => d.id === "han-quoc")!;

  return (
    <>
      {/* Elevated Hero */}
      <section className="bg-navy-950 text-white py-16 lg:py-22 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={korea.image}
            alt="Du học Hàn Quốc"
            fill
            priority
            className="object-cover opacity-28"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-950/60" />
        </div>
        <div className="absolute inset-0 bg-navy-grid opacity-50 pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-1/4 w-[480px] h-[480px] rounded-full bg-orange-500/18 blur-[120px] pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-white">
              <ShieldCheck className="w-4 h-4 text-orange-400" />
              {korea.accentLabel} · Tuyển sinh các kỳ 2026 – 2027
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] text-balance">
              {korea.name} —{" "}
              <span className="text-orange-400">146+ Trường Đối Tác</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              {korea.tagline}. {korea.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#danh-sach-truong"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-2xl shadow-[0_12px_28px_rgba(240,128,32,0.35)] transition-all hover:-translate-y-0.5"
              >
                Tra cứu danh sách trường
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#tu-van"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/18 border border-white/20 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-2xl transition-colors"
              >
                Tư vấn hồ sơ miễn phí
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden border border-white/18 shadow-2xl">
              <Image
                src="/images/hero-campus.jpg"
                alt="Học viên du học Hàn Quốc tại SEOUL TOKYO"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/12 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-white">Hỗ trợ luyện phỏng vấn 1-1</p>
                  <p className="text-xs text-white/80">Cùng ThS. Vũ Văn Trường &amp; đội ngũ STIE</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-orange-500 text-white text-xs font-bold shrink-0">
                  D4-1 · D2
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-16 lg:py-20 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Các hệ đào tạo tại Hàn Quốc
            </h2>
            <p className="mt-2.5 text-muted">
              Lựa chọn lộ trình phù hợp với học lực, trình độ tiếng Hàn và mục tiêu nghề nghiệp của bạn.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {korea.programs.map((program) => (
              <div
                key={program.id}
                className="rounded-3xl border border-line bg-canvas p-7 flex flex-col justify-between gap-5 hover:border-navy-900/25 hover:shadow-[0_12px_32px_rgba(5,61,36,0.06)] transition-all"
              >
                <div>
                  <span className="inline-block px-3.5 py-1.5 rounded-xl bg-navy-900 text-white text-xs font-bold mb-4">
                    {program.code}
                  </span>
                  <h3 className="text-xl font-extrabold text-navy-900">{program.title}</h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{program.summary}</p>
                  <div className="mt-5 pt-4 border-t border-line space-y-2.5 text-xs text-ink">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-orange-500 shrink-0" />
                      <span>
                        <strong>Kỳ nhập học:</strong> {program.intake}
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <GraduationCap className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>Điều kiện:</strong> {program.requirement}
                      </span>
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 pt-3 border-t border-line">
                  {program.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs font-semibold text-emerald-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Interactive 146-University Directory */}
      <KoreaUniversityDirectory />

      {/* Consultation Form */}
      <section id="tu-van" className="py-16 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm />
        </div>
      </section>
    </>
  );
}
