import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, GraduationCap, CheckCircle2, ArrowRight } from "lucide-react";
import { DESTINATIONS } from "@/data/site-data";
import { ConsultationForm } from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Du học & XKLĐ Nhật Bản",
  description: "Chương trình du học Nhật Bản vừa học vừa làm, học bổng lên đến 100%, 4 kỳ nhập học linh hoạt và xuất khẩu lao động Nhật Bản uy tín.",
};

const INTAKES = [
  { month: "Tháng 1", label: "Kỳ Mùa Đông", desc: "Thời gian học ngắn nhất (1 năm 3 tháng), phù hợp học viên đã có nền tảng tiếng Nhật tốt." },
  { month: "Tháng 4", label: "Kỳ Chính Mùa Xuân", desc: "Chỉ tiêu tuyển sinh lớn nhất trong năm, thời gian học 2 năm, thuận lợi thi lên Đại học." },
  { month: "Tháng 7", label: "Kỳ Mùa Hè", desc: "Phù hợp học viên chuẩn bị hồ sơ đầu năm, kết hợp ôn luyện tiếng Nhật bài bản." },
  { month: "Tháng 10", label: "Kỳ Mùa Thu", desc: "Rất được ưa chuộng vì vừa kịp tốt nghiệp THPT tại Việt Nam, có thời gian chuẩn bị chu đáo." },
];

export default function JapanPage() {
  const japan = DESTINATIONS.find((d) => d.id === "nhat-ban")!;

  return (
    <>
      <section className="bg-navy-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-grid opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-orange-500 text-white text-xs font-bold">
              {japan.accentLabel}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {japan.name}
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              {japan.tagline}. {japan.description}
            </p>
            <a
              href="#tu-van"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Đăng ký tư vấn Nhật Bản
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src={japan.image}
                alt="Du học Nhật Bản"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="xkld" className="py-16 lg:py-20 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
              Lộ trình Du học &amp; Việc làm tại Nhật Bản
            </h2>
            <p className="mt-2.5 text-muted">
              Đa dạng lựa chọn phù hợp mục tiêu học thuật lẫn tích lũy tài chính của gia đình.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {japan.programs.map((program) => (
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
            4 kỳ nhập học tại Nhật Bản trong năm
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INTAKES.map((item) => (
              <div key={item.month} className="bg-white rounded-2xl border border-line p-6">
                <span className="inline-block px-3 py-1 rounded-lg bg-orange-50 text-orange-600 text-xs font-bold mb-3">
                  {item.month}
                </span>
                <h3 className="text-lg font-extrabold text-navy-900">{item.label}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{item.desc}</p>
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
