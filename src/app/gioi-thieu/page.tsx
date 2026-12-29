import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Compass, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { SITE_INFO, STATS, PILLARS, ROADMAP_STEPS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: `Tìm hiểu về ${SITE_INFO.companyName} — thành lập từ 2018 với hơn 8 năm kinh nghiệm tư vấn du học Hàn Quốc, Nhật Bản và Đài Loan.`,
};

const icons = {
  vision: Compass,
  mission: Sparkles,
  values: Award,
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-grid opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Về {SITE_INFO.shortName}
            </h1>
            <p className="mt-4 text-lg text-white/80 leading-relaxed">
              {SITE_INFO.companyName} — “{SITE_INFO.slogan}”. Đồng hành cùng thế hệ trẻ Việt Nam chinh phục tri thức tại Hàn Quốc, Nhật Bản và Đài Loan từ năm {SITE_INFO.foundedYear}.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
              Lời mở đầu &amp; Câu chuyện thương hiệu
            </h2>
            <p className="text-muted leading-relaxed">
              Thành lập từ năm 2018 tại thành phố Hải Phòng, SEOUL TOKYO ra đời với mong muốn xây dựng một cầu nối giáo dục minh bạch, tận tâm và chuẩn mực dành cho học sinh, sinh viên Việt Nam có ước mơ học tập tại các quốc gia phát triển hàng đầu châu Á.
            </p>
            <p className="text-muted leading-relaxed">
              Dưới sự dẫn dắt của <strong className="text-navy-900">{SITE_INFO.founder}</strong> ({SITE_INFO.founderCredential}), đội ngũ chuyên viên và giảng viên của chúng tôi không ngừng mở rộng mạng lưới liên kết với hơn 300 trường đại học, cao đẳng uy tín tại Hàn Quốc, Nhật Bản và Đài Loan.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {STATS.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-canvas border border-line p-4">
                  <p className="text-2xl sm:text-3xl font-extrabold text-orange-500 tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-sm font-bold text-navy-900 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-line shadow-lg">
              <Image
                src="/images/hero-campus.jpg"
                alt="Ban lãnh đạo và học viên SEOUL TOKYO"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <p className="text-xs text-muted text-center">
              Tập thể giảng viên, chuyên viên và học viên tại trụ sở {SITE_INFO.shortName}, Hải Phòng.
            </p>
          </div>
        </div>
      </section>

      <section id="su-menh" className="py-16 lg:py-20 bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
              Tầm nhìn, Sứ mệnh &amp; Giá trị cốt lõi
            </h2>
            <p className="mt-3 text-muted">
              Kim chỉ nam định hướng mọi hoạt động tư vấn, đào tạo và hỗ trợ du học sinh của SEOUL TOKYO.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = icons[pillar.id as keyof typeof icons] ?? Compass;
              return (
                <div key={pillar.id} className="bg-white rounded-2xl border border-line p-7">
                  <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-extrabold text-navy-900 mb-3">{pillar.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
                Cam kết đồng hành dài lâu
              </h2>
              <div className="space-y-3 pt-2">
                {ROADMAP_STEPS.map((s) => (
                  <div key={s.step} className="flex items-start gap-3 p-4 rounded-2xl bg-canvas border border-line">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-navy-900 text-sm sm:text-base">{s.title}</p>
                      <p className="text-sm text-muted mt-0.5">{s.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 bg-navy-900 text-white rounded-3xl p-8 space-y-5">
              <h3 className="text-2xl font-extrabold">Nhận tư vấn trực tiếp cùng đội ngũ chuyên gia</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Chúng tôi sẵn sàng lắng nghe nguyện vọng và xây dựng lộ trình học tập phù hợp nhất cho bạn.
              </p>
              <Link
                href="/lien-he"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                Liên hệ ngay
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
