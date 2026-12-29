import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";
import { ConsultationForm } from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: `Liên hệ ${SITE_INFO.companyName} tại Hải Phòng. Hotline/Zalo: ${SITE_INFO.phone}, Email: ${SITE_INFO.email}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-900 text-white py-14 lg:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-grid opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Liên hệ {SITE_INFO.shortName}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-white/80 max-w-2xl">
            Ghé thăm trực tiếp văn phòng tại Hải Phòng hoặc gửi yêu cầu tư vấn miễn phí — chúng tôi luôn sẵn sàng đồng hành cùng bạn.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl border border-line p-7 space-y-5">
              <h2 className="text-xl font-extrabold text-navy-900">
                Thông tin văn phòng
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-bold text-navy-900">Địa chỉ</p>
                    <p className="text-muted mt-0.5 leading-relaxed">{SITE_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-bold text-navy-900">Hotline</p>
                    <a href={SITE_INFO.phoneHref} className="text-orange-600 font-bold text-base tabular-nums">
                      {SITE_INFO.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-bold text-navy-900">Zalo tư vấn</p>
                    <a href={SITE_INFO.zaloHref} target="_blank" rel="noopener noreferrer" className="text-navy-900 hover:text-orange-600 font-semibold tabular-nums">
                      {SITE_INFO.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-bold text-navy-900">Email</p>
                    <a href={SITE_INFO.emailHref} className="text-muted hover:text-orange-600">
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-bold text-navy-900">Giờ làm việc</p>
                    <p className="text-muted mt-0.5">{SITE_INFO.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-line bg-white h-64">
              <iframe
                title="Bản đồ SEOUL TOKYO Hải Phòng"
                src="https://www.google.com/maps?q=Duong+Truong+Chinh+Phuong+Tu+Minh+Hai+Phong&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </>
  );
}
