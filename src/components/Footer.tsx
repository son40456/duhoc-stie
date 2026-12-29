import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, Globe, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-navy-grid opacity-50 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo.png"
                  alt={SITE_INFO.companyName}
                  width={44}
                  height={44}
                  className="object-contain w-10 h-10"
                />
              </div>
              <div>
                <p className="font-extrabold text-lg tracking-tight text-white leading-none">
                  SEOUL TOKYO
                </p>
                <p className="text-[11px] text-white/65 uppercase tracking-wider mt-1">
                  International Education
                </p>
              </div>
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {SITE_INFO.shortName} tự hào là đơn vị có hơn 8 năm kinh nghiệm hoạt động
              trong lĩnh vực tư vấn, đào tạo và đưa du học sinh Việt Nam đến học tập tại{" "}
              <span className="text-white font-medium">Hàn Quốc, Nhật Bản và Đài Loan</span>.
            </p>
            <p className="text-sm font-semibold text-orange-400">
              “{SITE_INFO.slogan}”
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-orange-500 text-xs font-semibold transition-colors inline-flex items-center gap-1"
              >
                Facebook <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_INFO.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-orange-500 text-xs font-semibold transition-colors inline-flex items-center gap-1"
              >
                TikTok <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_INFO.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-orange-500 text-xs font-semibold transition-colors inline-flex items-center gap-1"
              >
                Zalo <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Programs column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Chương trình
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/du-hoc-han-quoc" className="hover:text-orange-400 transition-colors">
                  Du học Hàn Quốc
                </Link>
              </li>
              <li>
                <Link href="/du-hoc-nhat-ban" className="hover:text-orange-400 transition-colors">
                  Du học Nhật Bản
                </Link>
              </li>
              <li>
                <Link href="/du-hoc-nhat-ban#xkld" className="hover:text-orange-400 transition-colors">
                  XKLĐ Nhật Bản
                </Link>
              </li>
              <li>
                <Link href="/du-hoc-dai-loan" className="hover:text-orange-400 transition-colors">
                  Du học Đài Loan
                </Link>
              </li>
              <li>
                <Link href="/#truong-doi-tac" className="hover:text-orange-400 transition-colors">
                  Trường đối tác
                </Link>
              </li>
            </ul>
          </div>

          {/* General links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Thông tin chung
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/gioi-thieu" className="hover:text-orange-400 transition-colors">
                  Giới thiệu công ty
                </Link>
              </li>
              <li>
                <Link href="/gioi-thieu#su-menh" className="hover:text-orange-400 transition-colors">
                  Sứ mệnh & Cam kết
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-orange-400 transition-colors">
                  Tin tức & Cẩm nang
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="hover:text-orange-400 transition-colors">
                  Liên hệ & Bản đồ
                </Link>
              </li>
              <li>
                <Link href="/#tu-van" className="hover:text-orange-400 transition-colors">
                  Đăng ký tư vấn
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Thông tin liên hệ
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-1" />
                <span>{SITE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <a href={SITE_INFO.phoneHref} className="hover:text-orange-400 transition-colors font-semibold tabular-nums">
                  {SITE_INFO.phone} (Hotline / Zalo)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <a href={SITE_INFO.emailHref} className="hover:text-orange-400 transition-colors">
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-orange-400 shrink-0" />
                <span>{SITE_INFO.website}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                <span>{SITE_INFO.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} {SITE_INFO.companyName}. Bảo lưu mọi quyền.</p>
          <div className="flex items-center gap-6">
            <Link href="/gioi-thieu#su-menh" className="hover:text-white transition-colors">
              Chính sách bảo mật
            </Link>
            <Link href="/gioi-thieu#su-menh" className="hover:text-white transition-colors">
              Trách nhiệm và cam kết
            </Link>
            <Link href="/lien-he" className="hover:text-white transition-colors">
              Phản hồi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
