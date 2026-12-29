"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ROADMAP_STEPS } from "@/data/site-data";

const STEP_DETAILS = [
  {
    duration: "Tuần 1 – 2",
    deliverables: [
      "Phân tích học bạ, năng lực ngoại ngữ và ngân sách gia đình",
      "Đề xuất 3 – 5 trường đại học/cao đẳng phù hợp nhất",
      "Lập bảng dự toán chi phí minh bạch theo từng giai đoạn",
    ],
  },
  {
    duration: "2 – 6 tháng",
    deliverables: [
      "Đào tạo tiếng Hàn / Nhật / Trung bài bản theo khung chuẩn",
      "Rèn kỹ năng phỏng vấn 1-1 trực tiếp với giảng viên",
      "Bồi dưỡng kỹ năng sống và tác phong trước khi xuất cảnh",
    ],
  },
  {
    duration: "Tháng 3 – 6",
    deliverables: [
      "Hoàn thiện hồ sơ xin thư mời nhập học chính thức",
      "Tối ưu bài luận giới thiệu bản thân (SOP) để săn học bổng",
      "Đăng ký ký túc xá và xác nhận kế hoạch tài chính",
    ],
  },
  {
    duration: "1 – 2 tháng",
    deliverables: [
      "Dịch thuật, công chứng và hợp pháp hóa lãnh sự giấy tờ",
      "Hỗ trợ luyện phỏng vấn Đại sứ quán / Lãnh sự quán",
      "Theo dõi sát tiến độ cấp mã code, COE và E-Visa",
    ],
  },
  {
    duration: "Đồng hành dài hạn",
    deliverables: [
      "Tổ chức tiễn bay tại sân bay và hướng dẫn nhập cảnh",
      "Hỗ trợ thủ tục nhận ký túc xá, làm thẻ cư trú & ngân hàng",
      "Kết nối cộng đồng cựu du học sinh SEOUL TOKYO tại bản địa",
    ],
  },
];

export function RoadmapInteractive() {
  const [active, setActive] = useState(0);
  const current = ROADMAP_STEPS[active];
  const detail = STEP_DETAILS[active];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-[1.1] text-balance">
              Lộ trình 5 bước rõ ràng, không phát sinh bất ngờ
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              Nhấn vào từng giai đoạn để xem chi tiết công việc và kết quả mà SEOUL TOKYO cam kết đồng hành cùng gia đình bạn.
            </p>
          </div>
          <Link
            href="/#tu-van"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-500 shrink-0"
          >
            Nhận lộ trình cá nhân hóa <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Step selector rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-2">
            {ROADMAP_STEPS.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-center gap-4 ${
                    isSelected
                      ? "bg-navy-900 border-navy-900 text-white shadow-[0_14px_34px_rgba(5,61,36,0.16)]"
                      : "bg-canvas border-line text-navy-900 hover:border-navy-900/25"
                  }`}
                >
                  <span
                    className={`text-sm font-extrabold tabular-nums w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-orange-500 text-white"
                        : "bg-white text-navy-900 border border-line"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-[15px] leading-snug">{item.title}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        isSelected ? "text-white/75" : "text-muted"
                      }`}
                    >
                      {STEP_DETAILS[idx].duration}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl bg-canvas border border-line p-7 sm:p-10 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="px-3.5 py-1.5 rounded-full bg-orange-50 text-orange-600 text-xs font-bold">
                    Giai đoạn {active + 1} / 5 · {detail.duration}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-base text-muted leading-relaxed">
                    {current.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-line space-y-3.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-navy-900/70">
                    Đầu việc trọng tâm
                  </p>
                  {detail.deliverables.map((d) => (
                    <div
                      key={d}
                      className="flex items-start gap-3 bg-white rounded-xl border border-line p-4"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-ink">{d}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
