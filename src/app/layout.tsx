import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { SITE_INFO } from "@/data/site-data";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_INFO.companyName} | Du học Hàn Quốc, Nhật Bản & Đài Loan`,
    template: `%s | ${SITE_INFO.shortName}`,
  },
  description:
    "SEOUL TOKYO (STIE) — Hơn 8 năm kinh nghiệm tư vấn, đào tạo và đưa du học sinh Việt Nam đến học tập tại Hàn Quốc, Nhật Bản và Đài Loan. Hotline/Zalo: 0932 915 686.",
  openGraph: {
    title: `${SITE_INFO.companyName} | Du học Hàn Quốc, Nhật Bản & Đài Loan`,
    description:
      "Nâng tầm tri thức – Chắp cánh ước mơ. Hơn 300 trường đối tác uy tín, 1.000+ du học sinh tin tưởng lựa chọn.",
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
