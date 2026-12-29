import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Calendar, GraduationCap, CheckCircle2, ArrowRight } from "lucide-react";
import { DESTINATIONS, PARTNER_UNIVERSITIES } from "@/data/site-data";
import { ConsultationForm } from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Du học Đài Loan",
  description: "Chương trình du học Đài Loan Hệ Ngôn ngữ, Hệ 1+4, Hệ Vừa học vừa làm, Đại học và Thạc sĩ cùng hơn 10 trường đối tác hàng đầu.",
};

export default function TaiwanPage() {
  const taiwan = DESTINATIONS.find((d) => d.id === "dai-loan")!;

  return (
    <>
      <section className="bg-navy-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-grid opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-orange-500 text-white text-xs font-bold">
              {taiwan.accentLabel}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {taiwan.name}
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              {taiwan.tagline}. {taiwan.description}
            </p>
            <a
              href="#tu-van"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Đăng ký tư vấn Đài Loan
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src={taiwan.image}
                alt="Du học Đài Loan"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
              5 hệ đào tạo linh hoạt tại Đài Loan
            </h2>
            <p className="mt-2.5 text-muted">
              Hệ Ngôn ngữ, Hệ 1+4, Hệ Vừa học vừa làm, Hệ Đại học và Hệ Thạc sĩ với chi phí hợp lý và cơ hội việc làm rộng mở.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {taiwan.programs.map((program) => (
              <div key={program.id} className="rounded-2xl border border-line bg-canvas p-6 flex flex-col justify-between gap-5">
                <div>
                  <span className="inline-block px-3 py-1 rounded-lg bg-navy-900 text-white text-xs font-bold mb-4">
                    {program.code}
                  </span>
                  <h3 className="text-xl font-extrabold text-navy-900">{program.title}</h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{program.summary}</p>
                  <div className="mt-4 pt-4 border-t border-line space-y-2 text-xs text-ink">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-orange-500 shrink-0" />
                      <span><strong>Kỳ nhập học:</strong> {program.intake}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <GraduationCap className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      <span><strong>Điều kiện:</strong> {program.requirement}</span>
                    </p>
                  </div>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-line">
                  {program.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs font-medium text-emerald-600">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight mb-8">
            Các trường Đại học đối tác tại Đài Loan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNER_UNIVERSITIES.map((uni) => (
              <div key={uni.id} className="bg-white rounded-2xl border border-line overflow-hidden flex flex-col">
                <div className="relative aspect-[16/10] bg-navy-50">
                  <Image
                    src={uni.image}
                    alt={uni.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted mb-2">
                      <span className="font-bold text-navy-900">{uni.type}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-orange-500" />
                        {uni.city}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-base text-navy-900 leading-snug">
                      {uni.name}
                    </h3>
                    <p className="text-xs text-muted mt-1">{uni.nativeName}</p>
                    <p className="text-sm text-ink/80 mt-2.5 leading-relaxed">{uni.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-line">
                    {uni.majors.map((major) => (
                      <span key={major} className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-navy-50 text-navy-900">
                        {major}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tu-van" className="py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm />
        </div>
      </section>
    </>
  );
}
