export interface ProgramItem {
  id: string;
  code?: string;
  title: string;
  summary: string;
  duration: string;
  intake: string;
  requirement: string;
  highlights: string[];
}

export interface DestinationCountry {
  id: "han-quoc" | "nhat-ban" | "dai-loan";
  name: string;
  shortName: string;
  englishName: string;
  href: string;
  tagline: string;
  description: string;
  image: string;
  accentLabel: string;
  keyHighlights: string[];
  programs: ProgramItem[];
}

export interface PartnerUniversity {
  id: string;
  name: string;
  nativeName: string;
  country: "han-quoc" | "dai-loan";
  countryLabel: string;
  city: string;
  type: string;
  image: string;
  summary: string;
  majors: string[];
  href: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: "han-quoc" | "nhat-ban" | "dai-loan";
  categoryLabel: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  content: string[];
}

export const SITE_INFO = {
  companyName: "CÔNG TY GIÁO DỤC QUỐC TẾ SEOUL TOKYO",
  shortName: "SEOUL TOKYO",
  englishName: "Seoul Tokyo International Education",
  slogan: "Nâng tầm tri thức – Chắp cánh ước mơ",
  foundedYear: 2018,
  founder: "ThS. Vũ Văn Trường",
  founderCredential: "Thạc sĩ Giáo dục Ngôn ngữ Hàn — Học viện Truyền thông Seoul",
  address: "Lô 25.04 Đường Trường Chinh, Phường Tứ Minh, Thành phố Hải Phòng",
  phone: "0932 915 686",
  phoneHref: "tel:0932915686",
  zaloHref: "https://zalo.me/0932915686",
  email: "seoultokyo@stie.edu.vn",
  emailHref: "mailto:seoultokyo@stie.edu.vn",
  website: "stie.edu.vn",
  facebook: "https://www.facebook.com/SeoulTokyoIE",
  tiktok: "https://www.tiktok.com/@seoultokyohd",
  workingHours: "Thứ 2 – Thứ 7: 08:00 – 17:30",
};

export const NAV_ITEMS = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/gioi-thieu" },
  { label: "Du học Hàn Quốc", href: "/du-hoc-han-quoc" },
  { label: "Du học Nhật Bản", href: "/du-hoc-nhat-ban" },
  { label: "Du học Đài Loan", href: "/du-hoc-dai-loan" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Liên hệ", href: "/lien-he" },
];

export const STATS = [
  { value: "8+", label: "Năm kinh nghiệm", detail: "Tư vấn du học & hướng nghiệp từ 2018" },
  { value: "20+", label: "Chương trình du học", detail: "Đa dạng lộ trình học thuật & nghề nghiệp" },
  { value: "300+", label: "Trường đối tác", detail: "Đại học & cao đẳng uy tín tại 3 quốc gia" },
  { value: "1.000+", label: "Du học sinh", detail: "Tin tưởng đồng hành và xuất cảnh thành công" },
];

export const DESTINATIONS: DestinationCountry[] = [
  {
    id: "han-quoc",
    name: "Du học Hàn Quốc",
    shortName: "Hàn Quốc",
    englishName: "South Korea",
    href: "/du-hoc-han-quoc",
    tagline: "Điểm đến hàng đầu châu Á với lộ trình D4-1, D2-1, D2-2 và Thạc sĩ D2-3 E-Visa",
    description:
      "SEOUL TOKYO đồng hành trực tiếp từ khâu đào tạo tiếng Hàn, chọn trường theo năng lực, xử lý hồ sơ chứng minh tài chính đến khi học viên ổn định cuộc sống tại Hàn Quốc.",
    image: "/images/korea-travel.png",
    accentLabel: "Thế mạnh số 1",
    keyHighlights: [
      "Hợp tác trực tiếp với hơn 100 trường Đại học & Cao đẳng tại Seoul, Gyeonggi, Busan, Daegu",
      "Hỗ trợ luyện phỏng vấn 1-1 và xử lý hồ sơ minh bạch, rõ ràng",
      "Đa dạng học bổng từ 30% – 100% học phí cho học viên đạt TOPIK",
    ],
    programs: [
      {
        id: "kr-d4-1",
        code: "D4-1",
        title: "Hệ tiếng Hàn",
        summary: "Dành cho học viên mới bắt đầu học tiếng Hàn tại các viện ngôn ngữ thuộc trường đại học ở Hàn Quốc.",
        duration: "6 tháng – 2 năm",
        intake: "Tháng 3, 6, 9, 12",
        requirement: "Tốt nghiệp THPT, GPA khuyến nghị từ 6.5+",
        highlights: ["Không yêu cầu TOPIK đầu vào", "Chuyển tiếp dễ dàng lên D2", "Được phép đi làm thêm sau 6 tháng"],
      },
      {
        id: "kr-d2-12",
        code: "D2-1 / D2-2",
        title: "Hệ Cao đẳng & Đại học",
        summary: "Dành cho học viên theo học chương trình chuyên ngành cao đẳng và cử nhân tại các trường đại học Hàn Quốc.",
        duration: "2 – 4 năm",
        intake: "Tháng 3 & Tháng 9",
        requirement: "Tốt nghiệp THPT, TOPIK 3+ (hoặc IELTS với hệ tiếng Anh)",
        highlights: ["Cơ hội học bổng 30% – 100%", "Thực tập hưởng lương nhiều ngành nghề", "Mở rộng cơ hội chuyển đổi visa E-7"],
      },
      {
        id: "kr-d2-3",
        code: "D2-3",
        title: "Hệ Thạc sĩ (Hỗ trợ E-Visa)",
        summary: "Dành cho sinh viên đã tốt nghiệp đại học mong muốn nâng cao bằng cấp và cơ hội nghề nghiệp tại Hàn Quốc.",
        duration: "2 năm",
        intake: "Tháng 3 & Tháng 9",
        requirement: "Bằng Cử nhân, TOPIK 3–4+ tùy chuyên ngành",
        highlights: ["Tỷ lệ xét duyệt cao", "Thời gian học linh hoạt", "Hỗ trợ định hướng nghiên cứu & việc làm"],
      },
    ],
  },
  {
    id: "nhat-ban",
    name: "Du học & XKLĐ Nhật Bản",
    shortName: "Nhật Bản",
    englishName: "Japan",
    href: "/du-hoc-nhat-ban",
    tagline: "Môi trường giáo dục kỷ luật, săn học bổng lên đến 100% và cơ hội việc làm bền vững",
    description:
      "Cơ hội học tập tại Nhật Bản, trải nghiệm công nghệ và văn hóa tiên tiến, kết hợp chương trình vừa học vừa làm và xuất khẩu lao động thu nhập ổn định.",
    image: "/images/banner-japan.png",
    accentLabel: "Học bổng lên đến 100%",
    keyHighlights: [
      "4 kỳ nhập học linh hoạt quanh năm: Tháng 1, 4, 7 và 10",
      "Chương trình học bổng toàn phần và hỗ trợ ký túc xá gần trường",
      "Tư vấn song song lộ trình du học và XKLĐ / kỹ sư theo đúng năng lực tài chính",
    ],
    programs: [
      {
        id: "jp-lang",
        code: "Nhật ngữ",
        title: "Du học vừa học vừa làm",
        summary: "Xây dựng nền tảng tiếng Nhật vững chắc tại trường Nhật ngữ, đồng thời trải nghiệm làm thêm hợp pháp theo quy định.",
        duration: "1 – 2 năm",
        intake: "Tháng 1, 4, 7, 10",
        requirement: "Tốt nghiệp THPT trở lên, tiếng Nhật N5 tương đương",
        highlights: ["Giới thiệu việc làm thêm ổn định", "Chuyển tiếp Cao đẳng / Đại học", "Chi phí minh bạch theo từng đợt"],
      },
      {
        id: "jp-scholarship",
        code: "Học bổng",
        title: "Du học ngắn hạn & Học bổng toàn phần",
        summary: "Các suất học bổng lên đến 100% học phí dành cho học sinh có học lực tốt hoặc năng lực tiếng Nhật nổi bật.",
        duration: "6 tháng – 4 năm",
        intake: "Tháng 4 & Tháng 10",
        requirement: "Hồ sơ học tập tốt, phỏng vấn trực tiếp cùng trường",
        highlights: ["Giảm tối đa gánh nặng tài chính", "Ưu tiên ký túc xá sinh viên", "Định hướng nghề nghiệp sau tốt nghiệp"],
      },
      {
        id: "jp-work",
        code: "XKLĐ / Kỹ sư",
        title: "Xuất khẩu lao động Nhật Bản",
        summary: "Kết nối các đơn hàng uy tín với mức thu nhập tốt, quy trình đào tạo tiếng và tác phong chuẩn Nhật.",
        duration: "3 – 5 năm",
        intake: "Tuyển sinh liên tục",
        requirement: "Đủ điều kiện sức khỏe, độ tuổi theo đơn hàng",
        highlights: ["Đào tạo tay nghề & tác phong bài bản", "Hợp đồng rõ ràng, quyền lợi đảm bảo", "Cơ hội tích lũy vốn và phát triển dài hạn"],
      },
    ],
  },
  {
    id: "dai-loan",
    name: "Du học Đài Loan",
    shortName: "Đài Loan",
    englishName: "Taiwan",
    href: "/du-hoc-dai-loan",
    tagline: "Chi phí hợp lý, bằng cấp quốc tế và cơ hội ở lại làm việc sau tốt nghiệp",
    description:
      "Đài Loan đang trở thành xu hướng hàng đầu của sinh viên Việt Nam nhờ chất lượng giáo dục chuẩn quốc tế, nhiều chương trình học bổng và chính sách hỗ trợ việc làm hấp dẫn.",
    image: "/images/banner-taiwan.png",
    accentLabel: "Xu hướng 2026",
    keyHighlights: [
      "Đầy đủ 5 hệ đào tạo: Ngôn ngữ, 1+4, Vừa học vừa làm, Đại học và Thạc sĩ",
      "Liên kết trực tiếp hơn 12 trường Đại học hàng đầu Đài Loan (NTPU, MCU, PCCU, CYUT...)",
      "Mức học phí và sinh hoạt phí dễ tiếp cận, nhiều chính sách hỗ trợ sinh viên quốc tế",
    ],
    programs: [
      {
        id: "tw-1plus4",
        code: "Hệ 1+4",
        title: "Dự bị tiếng & Cử nhân",
        summary: "1 năm học tiếng Trung kết hợp 4 năm học chuyên ngành tại các trường đại học uy tín ở Đài Loan.",
        duration: "5 năm",
        intake: "Tháng 2 & Tháng 9",
        requirement: "Tốt nghiệp THPT, chưa cần TOCFL cao",
        highlights: ["Lộ trình mượt mà cho người mới bắt đầu", "Học bổng hấp dẫn từ năm đầu", "Chuyển tiếp thẳng chuyên ngành"],
      },
      {
        id: "tw-vhvl",
        code: "VHVL",
        title: "Hệ Vừa học vừa làm",
        summary: "Kết hợp học tập chuyên ngành với cơ hội thực hành tại doanh nghiệp, tích lũy kinh nghiệm và thu nhập.",
        duration: "4 năm",
        intake: "Tháng 2 & Tháng 9",
        requirement: "Tốt nghiệp THPT, sức khỏe tốt",
        highlights: ["Thực hành hưởng lương tại doanh nghiệp", "Giảm áp lực chi phí sinh hoạt", "Cơ hội làm việc chính thức sau tốt nghiệp"],
      },
      {
        id: "tw-bachelor",
        code: "Đại học / ThS",
        title: "Hệ Ngôn ngữ, Đại học & Thạc sĩ",
        summary: "Đa dạng ngành học từ Quản trị, Công nghệ, Điều dưỡng đến Ngôn ngữ và Văn hóa với bằng cấp quốc tế.",
        duration: "1 – 4 năm",
        intake: "Tháng 2, 6, 9, 12",
        requirement: "Tốt nghiệp THPT (Cử nhân) hoặc Đại học (Thạc sĩ)",
        highlights: ["Môi trường học thuật tiên tiến", "Nhiều chương trình giảng dạy bằng tiếng Anh", "Hỗ trợ hồ sơ học bổng toàn diện"],
      },
    ],
  },
];

export const ROADMAP_STEPS = [
  {
    step: "01",
    title: "Tư vấn & Định hướng",
    description: "Đánh giá học lực, tài chính, sở thích ngành nghề và xây dựng lộ trình du học cá nhân hóa miễn phí.",
  },
  {
    step: "02",
    title: "Đào tạo Ngoại ngữ",
    description: "Học tiếng Hàn, Nhật hoặc Trung cùng giáo viên giàu kinh nghiệm, luyện phỏng vấn 1-1 chuẩn thực tế.",
  },
  {
    step: "03",
    title: "Chọn trường & Học bổng",
    description: "Kết nối trực tiếp 300+ trường đối tác, tối ưu hồ sơ để tăng khả năng nhận học bổng cao nhất.",
  },
  {
    step: "04",
    title: "Xử lý Hồ sơ & Visa",
    description: "Dịch thuật, công chứng, chứng minh tài chính và nộp hồ sơ xin thư mời, mã code / E-Visa minh bạch.",
  },
  {
    step: "05",
    title: "Xuất cảnh & Đồng hành",
    description: "Tiễn bay tại sân bay, hướng dẫn nhập học, ký túc xá và hỗ trợ học viên xuyên suốt quá trình học tập.",
  },
];

export const PILLARS = [
  {
    id: "vision",
    title: "Tầm nhìn",
    description:
      "Trở thành tổ chức đào tạo và tư vấn du học Hàn Quốc, Nhật Bản và Đài Loan có quy mô hàng đầu Việt Nam, với đội ngũ chuyên nghiệp và chất lượng dịch vụ xuất sắc chuẩn quốc tế.",
  },
  {
    id: "mission",
    title: "Sứ mệnh",
    description:
      "Chắp cánh ước mơ trở thành công dân toàn cầu cho học viên thông qua các chương trình du học và việc làm tại Hàn Quốc, Nhật Bản và Đài Loan nhanh chóng, tối ưu nhất.",
  },
  {
    id: "values",
    title: "Giá trị cốt lõi",
    description:
      "Phục vụ bằng sự tận tâm, coi học viên như người thân; tinh thần phụng sự cộng đồng; luôn sáng tạo, học hỏi, hướng tới phong cách làm việc chuyên nghiệp và tư duy toàn cầu.",
  },
];

export const PARTNER_UNIVERSITIES: PartnerUniversity[] = [
  {
    id: "tw-dyhu",
    name: "Học viện Điều dưỡng và Sức khỏe Đức Dục",
    nativeName: "德育護理健康學院 · Deh Yu College (DYHU)",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Keelung",
    type: "Điều dưỡng & Sức khỏe",
    image: "/images/tw-dyhu.png",
    summary: "Chuyên sâu về Điều dưỡng, Chăm sóc sức khỏe và Dịch vụ cộng đồng với cơ hội thực tập bệnh viện lớn.",
    majors: ["Điều dưỡng", "Chăm sóc sức khỏe", "Quản lý làm đẹp"],
    href: "/du-hoc-dai-loan",
  },
  {
    id: "tw-pccu",
    name: "Đại học Văn hóa Trung Quốc",
    nativeName: "中國文化大學 · Chinese Culture University (PCCU)",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Đài Bắc",
    type: "Đại học Tổng hợp",
    image: "/images/tw-pccu.png",
    summary: "Ngôi trường danh tiếng tọa lạc tại Dương Minh Sơn (Đài Bắc), mạnh về Truyền thông, Kinh doanh và Văn hóa.",
    majors: ["Truyền thông", "Quản trị Kinh doanh", "Ngôn ngữ"],
    href: "/du-hoc-dai-loan",
  },
  {
    id: "tw-fgu",
    name: "Đại học Phật Quang",
    nativeName: "佛光大學 · Fo Guang University (FGU)",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Nghi Lan",
    type: "Đại học Tư thục",
    image: "/images/tw-fgu.png",
    summary: "Khuôn viên xanh hiện đại, chính sách học bổng hào phóng dành cho sinh viên quốc tế.",
    majors: ["Du lịch & Khách sạn", "Công nghệ thông tin", "Nhân văn"],
    href: "/du-hoc-dai-loan",
  },
  {
    id: "tw-cyut",
    name: "Đại học Công nghệ Triều Dương",
    nativeName: "朝陽科技大學 · Chaoyang University of Technology",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Đài Trung",
    type: "Công nghệ & Kỹ thuật",
    image: "/images/tw-cyut.png",
    summary: "Top đầu các trường công nghệ tư thục tại Đài Loan với liên kết doanh nghiệp chặt chẽ.",
    majors: ["Kỹ thuật", "Thiết kế", "Hàng không & Quản trị"],
    href: "/du-hoc-dai-loan",
  },
  {
    id: "tw-ntpu",
    name: "Đại học Quốc lập Đài Bắc",
    nativeName: "國立臺北大學 · National Taipei University (NTPU)",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Tân Bắc / Đài Bắc",
    type: "Đại học Quốc lập",
    image: "/images/tw-ntpu.png",
    summary: "Đại học công lập trọng điểm nổi bật về Luật, Kinh tế, Tài chính và Hành chính công.",
    majors: ["Kinh tế", "Tài chính", "Quản trị công"],
    href: "/du-hoc-dai-loan",
  },
  {
    id: "tw-ctu",
    name: "Đại học Công nghệ Kiến Quốc",
    nativeName: "建國科技大學 · Chienkuo Technology University",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Chương Hóa",
    type: "Công nghệ Ứng dụng",
    image: "/images/tw-ctu.png",
    summary: "Thế mạnh đào tạo thực hành kỹ thuật, cơ khí, tự động hóa và hệ vừa học vừa làm.",
    majors: ["Cơ khí", "Điện tử", "Tự động hóa"],
    href: "/du-hoc-dai-loan",
  },
  {
    id: "tw-wfu",
    name: "Đại học Khoa học Kỹ thuật Ngô Phụng",
    nativeName: "吳鳳科技大學 · WuFeng University",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Gia Nghĩa",
    type: "Kỹ thuật & Dịch vụ",
    image: "/images/tw-wfu.png",
    summary: "Môi trường học tập thân thiện, chi phí sinh hoạt hợp lý cùng nhiều chương trình thực tập doanh nghiệp.",
    majors: ["Kỹ thuật an toàn", "Du lịch", "Cơ điện tử"],
    href: "/du-hoc-dai-loan",
  },
  {
    id: "tw-cnu",
    name: "Đại học Khoa học & Dược Gia Nam",
    nativeName: "嘉南藥理大學 · Chia Nan University (CNU)",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Đài Nam",
    type: "Dược & Khoa học",
    image: "/images/tw-cnu.png",
    summary: "Trường đại học hàng đầu về Dược học, Mỹ phẩm, Chăm sóc sức khỏe và Môi trường.",
    majors: ["Dược phẩm", "Khoa học mỹ phẩm", "Quản trị khách sạn"],
    href: "/du-hoc-dai-loan",
  },
  {
    id: "tw-hwu",
    name: "Đại học Khoa học Kỹ thuật Tỉnh Ngô",
    nativeName: "醒吾科技大學 · Hsing Wu University",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Tân Bắc",
    type: "Sáng tạo & Kinh doanh",
    image: "/images/tw-hwu.png",
    summary: "Nổi bật trong đào tạo Truyền thông, Thời trang, Du lịch và Kinh doanh quốc tế gần trung tâm Đài Bắc.",
    majors: ["Du lịch", "Thiết kế thời trang", "Truyền thông số"],
    href: "/du-hoc-dai-loan",
  },
  {
    id: "tw-nhu",
    name: "Đại học Nam Hoa",
    nativeName: "南華大學 · Nanhua University",
    country: "dai-loan",
    countryLabel: "Đài Loan",
    city: "Gia Nghĩa",
    type: "Đại học Tổng hợp",
    image: "/images/tw-nhu.png",
    summary: "Nổi tiếng với triết lý giáo dục nhân văn, học bổng cao và môi trường học tập quốc tế hóa.",
    majors: ["Quản trị quốc tế", "Khoa học xã hội", "Nghệ thuật"],
    href: "/du-hoc-dai-loan",
  },
];

export const KOREA_UNIVERSITIES = [
  {
    id: "kr-kmou",
    name: "Đại học Hàng hải và Hải dương Hàn Quốc",
    englishName: "Korea Maritime & Ocean University (KMOU)",
    city: "Busan",
    strength: "Đại học Quốc gia hàng đầu về Hàng hải, Đại dương và Logistics",
    program: "D4-1 / D2-2 / D2-3",
  },
  {
    id: "kr-jbnu",
    name: "Đại học Quốc gia Jeonbuk",
    englishName: "Jeonbuk National University (JBNU)",
    city: "Jeonju",
    strength: "Đại học trọng điểm quốc gia với thế mạnh đào tạo và nghiên cứu",
    program: "D4-1 / D2-2 / D2-3",
  },
  {
    id: "kr-kyungdong",
    name: "Đại học Kyungdong",
    englishName: "Kyungdong University (KDU)",
    city: "Gangwon / Gyeonggi",
    strength: "Định hướng quốc tế với 3 cơ sở đào tạo hiện đại tại Hàn Quốc",
    program: "D4-1 / D2-2",
  },
  {
    id: "kr-gtec",
    name: "Đại học Khoa học Kỹ thuật Gyeonggi",
    englishName: "Gyeonggi University of Science and Technology",
    city: "Siheung, Gyeonggi",
    strength: "Đào tạo kỹ thuật ứng dụng hàng đầu, gắn liền với khu công nghiệp lớn",
    program: "D4-1 / D2-1",
  },
  {
    id: "kr-myongji",
    name: "Cao đẳng Myongji",
    englishName: "Myongji College",
    city: "Seoul",
    strength: "Trường cao đẳng nghề top đầu ngay tại trung tâm Seoul",
    program: "D4-1 / D2-1",
  },
  {
    id: "kr-kiwu",
    name: "Đại học Nữ sinh Kyung-In",
    englishName: "Kyung-In Women's University",
    city: "Incheon",
    strength: "Tiên phong về ứng dụng AI, Thiết kế, Hàng không và Làm đẹp",
    program: "D4-1 / D2-1 / D2-2",
  },
  {
    id: "kr-chosun",
    name: "Cao đẳng Kỹ thuật Chosun",
    englishName: "Chosun College of Science & Technology",
    city: "Gwangju",
    strength: "Đào tạo kỹ thuật thực hành và cơ hội việc làm cao tại khu vực Gwangju",
    program: "D4-1 / D2-1",
  },
  {
    id: "kr-tsu",
    name: "Đại học Khoa học Daegu",
    englishName: "Taegu Science University (TSU)",
    city: "Daegu",
    strength: "Trường điều dưỡng đầu tiên của Daegu, nổi bật nhóm ngành Y tế & Ẩm thực",
    program: "D4-1 / D2-1",
  },
  {
    id: "kr-kyungbok",
    name: "Đại học Kyungbok",
    englishName: "Kyungbok University",
    city: "Namyangju, Gyeonggi",
    strength: "Thế mạnh đào tạo thực hành và tỷ lệ có việc làm sau tốt nghiệp cao",
    program: "D4-1 / D2-1 / D2-2",
  },
  {
    id: "kr-eulji",
    name: "Đại học Eulji",
    englishName: "Eulji University",
    city: "Daejeon / Seongnam",
    strength: "Trường đứng đầu về Y khoa, Điều dưỡng và Khoa học sức khỏe",
    program: "D4-1 / D2-2 / D2-3",
  },
  {
    id: "kr-yongin",
    name: "Đại học Khoa học và Nghệ thuật Yongin",
    englishName: "Yongin Arts & Science University",
    city: "Yongin, Gyeonggi",
    strength: "Trường top về Nghệ thuật, Giải trí, Truyền thông và Dịch vụ",
    program: "D4-1 / D2-1",
  },
  {
    id: "kr-nazarene",
    name: "Đại học Korea Nazarene",
    englishName: "Korea Nazarene University",
    city: "Cheonan",
    strength: "Nổi bật với các ngành Phúc lợi xã hội, Phục hồi chức năng & Giáo dục đặc biệt",
    program: "D4-1 / D2-2",
  },
];

export const STUDENT_GALLERY = [
  {
    src: "/images/student-1.jpg",
    caption: "Tiễn học viên SEOUL TOKYO xuất cảnh sang Hàn Quốc",
    tag: "Du học Hàn Quốc",
  },
  {
    src: "/images/student-2.jpg",
    caption: "Hành trình chinh phục tri thức bắt đầu từ sân bay Nội Bài",
    tag: "Xuất cảnh 2026",
  },
  {
    src: "/images/student-3.jpg",
    caption: "Du học sinh sẵn sàng cho học kỳ mới tại xứ sở kim chi",
    tag: "Kỳ nhập học mới",
  },
  {
    src: "/images/student-4.jpg",
    caption: "Thầy trò SEOUL TOKYO lưu giữ khoảnh khắc trước giờ bay",
    tag: "Đồng hành tận tâm",
  },
  {
    src: "/images/student-5.jpg",
    caption: "Tự tin vươn ra thế giới cùng cộng đồng cựu du học sinh STIE",
    tag: "Thành công",
  },
  {
    src: "/images/student-6.jpg",
    caption: "Hàng nghìn giấc mơ đã cất cánh cùng SEOUL TOKYO từ 2018",
    tag: "Cộng đồng STIE",
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    slug: "du-hoc-han-quoc-ky-nguyen-moi",
    title: "Du học Hàn Quốc bước vào kỷ nguyên mới: Từ “thu hút số lượng” đến “đào tạo nhân tài”",
    category: "han-quoc",
    categoryLabel: "Du học Hàn Quốc",
    date: "23/09/2026",
    readTime: "5 phút đọc",
    excerpt:
      "Chính sách giáo dục quốc tế của Hàn Quốc đang có những chuyển dịch mạnh mẽ, ưu tiên chất lượng học thuật và cơ hội việc làm lâu dài cho sinh viên quốc tế.",
    image: "/images/news-era.jpg",
    content: [
      "Trong những năm gần đây, Hàn Quốc không chỉ đặt mục tiêu gia tăng số lượng du học sinh quốc tế mà còn đặc biệt chú trọng nâng cao chất lượng tuyển sinh và đào tạo nhân lực chuyên môn cao.",
      "Các trường đại học hàng đầu đang mở rộng chương trình học bổng, tăng cường đào tạo kỹ năng nghề nghiệp thực tế và phối hợp trực tiếp với doanh nghiệp để tạo đầu ra bền vững cho sinh viên sau tốt nghiệp.",
      "Với học sinh Việt Nam, việc chuẩn bị tốt năng lực tiếng Hàn (TOPIK), hồ sơ học tập minh bạch và lựa chọn đúng trường theo định hướng ngành nghề ngay từ đầu là chìa khóa thành công.",
      "SEOUL TOKYO luôn cập nhật sát sao các chính sách mới nhất từ Đại sứ quán và các trường đối tác để xây dựng lộ trình an toàn, hiệu quả cho từng học viên.",
    ],
  },
  {
    slug: "6-truong-dai-hoc-han-quoc-ho-tro-viec-lam",
    title: "6 trường đại học Hàn Quốc hỗ trợ sinh viên quốc tế tìm việc, khởi nghiệp và định cư",
    category: "han-quoc",
    categoryLabel: "Du học Hàn Quốc",
    date: "23/09/2026",
    readTime: "4 phút đọc",
    excerpt:
      "Danh sách các trường đại học được Bộ Giáo dục Hàn Quốc lựa chọn với hệ sinh thái kết nối doanh nghiệp, hỗ trợ việc làm và định hướng cư trú sau tốt nghiệp.",
    image: "/images/news-6uni.png",
    content: [
      "Nhằm giữ chân nguồn nhân lực chất lượng cao, Bộ Giáo dục Hàn Quốc đã triển khai chương trình hỗ trợ đặc biệt tại nhiều trường đại học trọng điểm có thế mạnh về kết nối doanh nghiệp.",
      "Sinh viên quốc tế theo học tại các trường này được tham gia tư vấn nghề nghiệp chuyên sâu, kết nối thực tập tại doanh nghiệp địa phương và hỗ trợ chuyển đổi sang visa làm việc E-7 sau khi ra trường.",
      "Liên hệ đội ngũ tư vấn của SEOUL TOKYO qua hotline 0932 915 686 để được gửi danh sách chi tiết ngành học, học phí và điều kiện học bổng của từng trường.",
    ],
  },
  {
    slug: "chuseok-tet-trung-thu-han-quoc",
    title: "Chuseok – Tết Trung thu và văn hóa đoàn viên đặc sắc của người Hàn Quốc",
    category: "han-quoc",
    categoryLabel: "Văn hóa Hàn Quốc",
    date: "24/09/2026",
    readTime: "3 phút đọc",
    excerpt:
      "Khám phá ý nghĩa sâu sắc của ngày lễ lớn nhất mùa thu tại Hàn Quốc để du học sinh nhanh chóng hòa nhập cuộc sống và văn hóa bản địa.",
    image: "/images/news-chuseok.jpg",
    content: [
      "Chuseok là một trong hai ngày lễ truyền thống quan trọng nhất trong năm tại Hàn Quốc, thường diễn ra vào ngày rằm tháng 8 âm lịch.",
      "Đây là dịp để các thành viên trong gia đình sum họp, tri ân tổ tiên và thưởng thức những món ăn truyền thống như bánh gạo Songpyeon, các loại Jeon và hoa quả đầu mùa.",
      "Đối với du học sinh Việt Nam, trải nghiệm Chuseok cùng bạn bè và nhà trường là cơ hội tuyệt vời để thấu hiểu sâu hơn tinh thần gắn kết và văn hóa ứng xử của người Hàn.",
    ],
  },
  {
    slug: "du-hoc-nhat-ban-2026-dieu-kien-chi-phi",
    title: "Du học Nhật Bản 2026: Điều kiện, chi phí, học bổng và quy trình hồ sơ chi tiết",
    category: "nhat-ban",
    categoryLabel: "Du học Nhật Bản",
    date: "31/10/2025",
    readTime: "6 phút đọc",
    excerpt:
      "Tổng hợp toàn bộ thông tin cần thiết cho học sinh chuẩn bị hồ sơ du học Nhật Bản: điều kiện đầu vào, 4 kỳ nhập học và cách săn học bổng lên đến 100%.",
    image: "/images/banner-japan.png",
    content: [
      "Nhật Bản tiếp tục là một trong những điểm đến lý tưởng nhất đối với du học sinh Việt Nam nhờ chất lượng giáo dục tiên tiến, môi trường sống an toàn và cơ hội việc làm rộng mở.",
      "Học sinh tốt nghiệp THPT trở lên có thể lựa chọn 4 kỳ nhập học trong năm: tháng 1, tháng 4, tháng 7 và tháng 10. Việc chuẩn bị sớm giúp tối ưu hóa cơ hội nhận học bổng và ký túc xá.",
      "SEOUL TOKYO hỗ trợ trọn gói từ tư vấn chọn vùng, chọn trường phù hợp ngân sách, đào tạo tiếng Nhật đến hoàn thiện hồ sơ xin COE và Visa.",
    ],
  },
  {
    slug: "tim-hieu-4-ky-nhap-hoc-nhat-ban",
    title: "Tìm hiểu 4 kỳ nhập học Nhật Bản: Nên chọn kỳ nào phù hợp nhất?",
    category: "nhat-ban",
    categoryLabel: "Du học Nhật Bản",
    date: "31/10/2025",
    readTime: "4 phút đọc",
    excerpt:
      "Phân tích ưu điểm của kỳ tháng 1, tháng 4, tháng 7 và tháng 10 giúp bạn chủ động lên kế hoạch học tiếng Nhật và chuẩn bị hồ sơ đúng hạn.",
    image: "/images/student-2.jpg",
    content: [
      "Các trường Nhật ngữ tại Nhật Bản có 4 kỳ tuyển sinh chính hàng năm: tháng 1 (mùa đông), tháng 4 (kỳ chính mùa xuân), tháng 7 (mùa hè) và tháng 10 (mùa thu).",
      "Trong đó, kỳ tháng 4 có số lượng chỉ tiêu lớn nhất và thời gian học lên tới 2 năm, rất phù hợp với các bạn mới tốt nghiệp THPT muốn hướng tới bậc Đại học hoặc Cao đẳng.",
      "Kỳ tháng 10 cũng được nhiều học sinh lựa chọn vì vừa kịp hoàn tất bằng tốt nghiệp THPT tại Việt Nam và có thêm thời gian học tiếng Nhật nền tảng.",
    ],
  },
  {
    slug: "dai-hoc-van-hoa-trung-quoc-pccu",
    title: "Đại học Văn hóa Trung Quốc (PCCU) – Điểm đến lý tưởng tại trung tâm Đài Bắc",
    category: "dai-loan",
    categoryLabel: "Du học Đài Loan",
    date: "24/10/2026",
    readTime: "4 phút đọc",
    excerpt:
      "Tìm hiểu cơ hội học tập, ngành đào tạo nổi bật và chính sách học bổng hấp dẫn tại Chinese Culture University dành cho sinh viên Việt Nam.",
    image: "/images/tw-pccu.png",
    content: [
      "Du học Đài Loan hiện đang là xu hướng mới tại Việt Nam khi sinh viên không chỉ được học tập trong môi trường chuẩn quốc tế mà còn có cơ hội làm việc ngay tại Đài Loan sau tốt nghiệp.",
      "Đại học Văn hóa Trung Quốc (PCCU) sở hữu vị trí ấn tượng tại khu vực Dương Minh Sơn, Đài Bắc, cùng hệ thống ngành học đa dạng từ Truyền thông, Kinh doanh đến Nghệ thuật và Ngôn ngữ.",
      "SEOUL TOKYO hỗ trợ hướng dẫn chuẩn bị hồ sơ nhập học, săn học bổng và làm thủ tục visa nhanh chóng cho học sinh đăng ký các kỳ tháng 2 và tháng 9.",
    ],
  },
  {
    slug: "hoc-vien-dieu-duong-duc-duc-dyhu",
    title: "Học viện Điều dưỡng và Sức khỏe Đức Dục (DYHU) – Lộ trình thực học, thực nghiệp",
    category: "dai-loan",
    categoryLabel: "Du học Đài Loan",
    date: "24/10/2026",
    readTime: "4 phút đọc",
    excerpt:
      "Cơ hội học tập nhóm ngành Điều dưỡng và Chăm sóc sức khỏe với nhu cầu nhân lực lớn và lộ trình nghề nghiệp rõ ràng tại Đài Loan.",
    image: "/images/tw-dyhu.png",
    content: [
      "Deh Yu College of Nursing and Health (DYHU) là ngôi trường uy tín trong đào tạo Điều dưỡng, Chăm sóc sức khỏe và Dịch vụ cộng đồng tại thành phố cảng Keelung, Đài Loan.",
      "Chương trình học chú trọng thực hành tại các cơ sở y tế đối tác, giúp sinh viên sớm tích lũy kinh nghiệm thực tế và sẵn sàng hội nhập thị trường lao động sau tốt nghiệp.",
    ],
  },
  {
    slug: "dai-hoc-phat-quang-fgu",
    title: "Đại học Phật Quang (Fo Guang University) – Khuôn viên xanh và học bổng rộng mở",
    category: "dai-loan",
    categoryLabel: "Du học Đài Loan",
    date: "24/10/2026",
    readTime: "3 phút đọc",
    excerpt:
      "Khám phá môi trường giáo dục nhân văn, cơ sở vật chất hiện đại và các suất học bổng dành riêng cho sinh viên quốc tế tại Nghi Lan, Đài Loan.",
    image: "/images/tw-fgu.png",
    content: [
      "Đại học Phật Quang (Fo Guang University – FGU) nổi tiếng với khuôn viên thiên nhiên thanh bình tại Nghi Lan cùng định hướng giáo dục toàn diện kết hợp lý thuyết và ứng dụng.",
      "Nhà trường thường xuyên triển khai các chương trình hỗ trợ học phí, ký túc xá và hoạt động giao lưu văn hóa phong phú cho sinh viên Việt Nam.",
    ],
  },
];
