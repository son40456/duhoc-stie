import type { Metadata } from "next";
import { NewsDirectory } from "@/components/NewsDirectory";

export const metadata: Metadata = {
  title: "Tin tức & Cẩm nang",
  description: "Cập nhật tin tức du học Hàn Quốc, Nhật Bản, Đài Loan, học bổng, visa và kinh nghiệm sống cho du học sinh.",
};

export default function NewsPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-14 lg:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-grid opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Tin tức &amp; Cẩm nang du học
          </h1>
          <p className="mt-3 text-base sm:text-lg text-white/80 max-w-2xl">
            Tổng hợp thông tin chính thống về học bổng, visa, trường đại học và đời sống du học sinh tại Hàn Quốc, Nhật Bản và Đài Loan.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NewsDirectory />
        </div>
      </section>
    </>
  );
}
