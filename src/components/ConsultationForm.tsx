"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";

export function ConsultationForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Hàn Quốc");
  const [program, setProgram] = useState("Hệ tiếng / Dự bị");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Vui lòng nhập họ và tên của bạn.");
      return;
    }
    const cleanPhone = phone.replace(/\s+/g, "");
    if (!/^[0-9+]{9,12}$/.test(cleanPhone)) {
      setError("Vui lòng nhập số điện thoại hợp lệ (9–12 chữ số).");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-line shadow-sm text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-extrabold text-navy-900">
          Đã tiếp nhận thông tin!
        </h3>
        <p className="text-sm sm:text-base text-muted leading-relaxed max-w-md mx-auto">
          Cảm ơn <strong className="text-navy-900">{name}</strong>. Chuyên viên tư vấn SEOUL TOKYO sẽ liên hệ số{" "}
          <strong className="text-navy-900 tabular-nums">{phone}</strong> để tư vấn lộ trình{" "}
          <strong className="text-navy-900">Du học {country} ({program})</strong> sớm nhất.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={SITE_INFO.zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-orange-400" />
            Chat Zalo ngay
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setPhone("");
              setNote("");
            }}
            className="text-sm font-semibold text-orange-600 hover:text-orange-500 px-4 py-2.5 cursor-pointer"
          >
            Gửi yêu cầu khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-3xl border border-line shadow-[0_18px_50px_rgba(5,61,36,0.08)] ${
        compact ? "p-6" : "p-6 sm:p-8"
      } space-y-4`}
      noValidate
    >
      <div>
        <h3 className="text-xl font-extrabold text-navy-900">
          Nhận tư vấn lộ trình miễn phí
        </h3>
        <p className="text-sm text-muted mt-1">
          Để lại thông tin — đội ngũ SEOUL TOKYO sẽ phản hồi trong vòng 24 giờ.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="consult-name" className="block text-xs font-bold text-navy-900">
            Họ và tên *
          </label>
          <input
            id="consult-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nguyễn Văn An"
            className="w-full h-11 px-3.5 rounded-xl border border-line bg-canvas text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:border-navy-900 outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="consult-phone" className="block text-xs font-bold text-navy-900">
            Số điện thoại / Zalo *
          </label>
          <input
            id="consult-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0932 915 686"
            className="w-full h-11 px-3.5 rounded-xl border border-line bg-canvas text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:border-navy-900 outline-none transition-colors tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="consult-country" className="block text-xs font-bold text-navy-900">
            Quốc gia quan tâm
          </label>
          <select
            id="consult-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-line bg-canvas text-sm text-ink focus:bg-white focus:border-navy-900 outline-none transition-colors"
          >
            <option value="Hàn Quốc">Hàn Quốc</option>
            <option value="Nhật Bản">Nhật Bản</option>
            <option value="Đài Loan">Đài Loan</option>
            <option value="Chưa quyết định">Cần tư vấn thêm</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="consult-program" className="block text-xs font-bold text-navy-900">
            Hệ chương trình
          </label>
          <select
            id="consult-program"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-line bg-canvas text-sm text-ink focus:bg-white focus:border-navy-900 outline-none transition-colors"
          >
            <option value="Hệ tiếng / Dự bị">Hệ tiếng / Dự bị</option>
            <option value="Cao đẳng / Đại học">Cao đẳng / Đại học</option>
            <option value="Hệ 1+4 / Vừa học vừa làm">Hệ 1+4 / Vừa học vừa làm</option>
            <option value="Hệ Thạc sĩ (E-Visa)">Hệ Thạc sĩ (E-Visa)</option>
            <option value="Xuất khẩu lao động / Kỹ sư">Xuất khẩu lao động / Kỹ sư</option>
          </select>
        </div>
      </div>

      {!compact && (
        <div className="space-y-1.5">
          <label htmlFor="consult-note" className="block text-xs font-bold text-navy-900">
            Ghi chú thêm (năm sinh, điểm GPA, kỳ dự kiến...)
          </label>
          <textarea
            id="consult-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ví dụ: Em sinh năm 2008, GPA 7.5, muốn nhập học kỳ tháng 9 tại Seoul..."
            className="w-full p-3.5 rounded-xl border border-line bg-canvas text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:border-navy-900 outline-none transition-colors resize-none"
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(240,128,32,0.28)] transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        <Send className="w-4 h-4" />
        Gửi đăng ký tư vấn miễn phí
      </button>

      <div className="flex items-center justify-center gap-4 pt-1 text-xs text-muted">
        <a href={SITE_INFO.phoneHref} className="inline-flex items-center gap-1 hover:text-navy-900 font-medium tabular-nums">
          <Phone className="w-3.5 h-3.5 text-orange-500" />
          {SITE_INFO.phone}
        </a>
        <span>•</span>
        <span className="text-emerald-600 font-semibold">Bảo mật thông tin 100%</span>
      </div>
    </form>
  );
}
