export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const bootcampItems: NavItem[] = [
  {
    label: "AI Digital Marketing Specialist Bootcamp",
    href: "/programs/ai-digital-marketing-bootcamp",
    description: "Kuasai strategi pemasaran digital berbasis AI — dari SEO, paid ads, hingga marketing automation selama 6 bulan.",
  },
  {
    label: "AI-Enhanced Fullstack Website Bootcamp",
    href: "/programs/ai-fullstack-website-bootcamp",
    description: "Bangun aplikasi web fullstack production-ready dengan React, Next.js, dan Node.js dipandu AI tools.",
  },
  {
    label: "AI-Enhanced Fullstack Android Bootcamp",
    href: "/programs/ai-fullstack-android-bootcamp",
    description: "Jadilah Android developer profesional menggunakan React Native, Firebase, dan integrasi AI modern.",
  },
  {
    label: "AI Machine Learning & Data Science Bootcamp",
    href: "/programs/ai-machine-learning-bootcamp",
    description: "Pelajari machine learning, deep learning, dan MLOps secara mendalam untuk karir di bidang AI.",
  },
  {
    label: "AI Web & Mobile Dev Bootcamp (React Stack)",
    href: "/programs/ai-web-mobile-bootcamp",
    description: "Kuasai pengembangan web dan mobile sekaligus menggunakan React dan React Native dengan bantuan AI.",
  },
];

export const businessItems: NavItem[] = [
  {
    label: "AI for Corporate Training",
    href: "/business/corporate-training",
    description: "Program pelatihan teknologi dan AI yang dirancang khusus untuk tim dan karyawan korporat.",
  },
  {
    label: "Digital Services",
    href: "/business/digital-services",
    description: "Layanan pengembangan produk digital, konsultasi teknologi, dan transformasi digital untuk bisnis.",
  },
  {
    label: "Hiring Partner",
    href: "/business/hiring-partner",
    description: "Rekrut talenta digital terbaik dari jaringan alumni HALTEV yang sudah terverifikasi skill-nya.",
  },
  {
    label: "Corporate Social Responsibility (CSR)",
    href: "/business/csr",
    description: "Program CSR literasi digital dan pelatihan teknologi untuk komunitas dan masyarakat luas.",
  },
];

export const sertifikasiItems: NavItem[] = [
  {
    label: "Sertifikasi Nasional / BNSP",
    href: "/sertifikasi/bnsp",
    description: "Raih sertifikasi kompetensi resmi yang diakui negara melalui Badan Nasional Sertifikasi Profesi (BNSP).",
  },
  {
    label: "Sertifikasi Internasional",
    href: "/sertifikasi/internasional",
    description: "Persiapan dan ujian sertifikasi internasional seperti AWS, Google Cloud, CompTIA, dan lainnya.",
  },
];

export const belajarMandiriItems: NavItem[] = [
  {
    label: "Video On-Demand",
    href: "/belajar-mandiri/video",
    description: "Akses ratusan jam video pembelajaran yang bisa ditonton kapan saja dan di mana saja.",
  },
  {
    label: "E-Book & Modul",
    href: "/belajar-mandiri/ebook",
    description: "Materi belajar terstruktur dalam format digital yang bisa diunduh dan dipelajari offline.",
  },
  {
    label: "Proyek Latihan",
    href: "/belajar-mandiri/projects",
    description: "Kerjakan proyek nyata untuk membangun portofolio dan mengasah skill secara praktikal.",
  },
  {
    label: "Komunitas & Forum",
    href: "/belajar-mandiri/komunitas",
    description: "Bergabung dengan ribuan pelajar aktif, tanya jawab, dan belajar bersama komunitas HALTEV.",
  },
];

export interface KursusItem {
  label: string;
  href: string;
  description: string;
  technologies: string[];
  outcome: string;
}

export interface KursusCategory {
  category: string;
  description: string;
  items: KursusItem[];
}

export const kursusCategories: KursusCategory[] = [
  {
    category: "Data Science & AI",
    description: "Kuasai analisis data, machine learning, dan AI engineering dari fondasi hingga level profesional siap kerja.",
    items: [
      {
        label: "Beginner Level",
        href: "/programs/data-science-beginner",
        description: "Fondasi data science: statistik, Python, dan eksplorasi data dari nol.",
        technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
        outcome: "Mampu mengolah dan memvisualisasikan data secara mandiri.",
      },
      {
        label: "Intermediate Level",
        href: "/programs/ai-machine-learning-bootcamp",
        description: "Machine learning klasik, feature engineering, dan model evaluation.",
        technologies: ["Scikit-learn", "XGBoost", "SQL", "Seaborn", "Tableau"],
        outcome: "Membangun dan mengevaluasi model ML untuk kasus bisnis nyata.",
      },
      {
        label: "Big Data Engineering",
        href: "/programs",
        description: "Arsitektur data skala besar, pipeline ETL, dan cloud data platform.",
        technologies: ["Apache Spark", "Kafka", "Airflow", "BigQuery", "dbt"],
        outcome: "Merancang pipeline data produksi skala enterprise.",
      },
    ],
  },
  {
    category: "AI-Driven Software Engineering",
    description: "Bangun aplikasi web, mobile, dan infrastruktur cloud dengan standar industri dan bantuan AI modern.",
    items: [
      {
        label: "Web Developer",
        href: "/programs/ai-fullstack-website-bootcamp",
        description: "Fullstack web development modern dengan React, Next.js, dan REST/GraphQL API.",
        technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
        outcome: "Membangun dan men-deploy aplikasi web production-ready.",
      },
      {
        label: "Mobile App Developer",
        href: "/programs/ai-fullstack-android-bootcamp",
        description: "Pengembangan aplikasi Android & iOS dengan React Native dan Expo.",
        technologies: ["React Native", "Expo", "Firebase", "TypeScript", "Redux"],
        outcome: "Merilis aplikasi mobile ke Google Play & App Store.",
      },
      {
        label: "DevOps Engineer",
        href: "/programs",
        description: "CI/CD, containerisasi, cloud infrastructure, dan monitoring produksi.",
        technologies: ["Docker", "Kubernetes", "GitHub Actions", "AWS", "Terraform"],
        outcome: "Mengelola infrastruktur cloud dan pipeline deployment otomatis.",
      },
    ],
  },
  {
    category: "Digital Marketing with AI",
    description: "Strategi pemasaran digital modern berbasis data dan AI — dari SEO hingga performance ads dan marketing automation.",
    items: [
      {
        label: "Beginner Level",
        href: "/programs/digital-marketing-intensive",
        description: "Dasar digital marketing: SEO, social media, content strategy, dan Google Ads.",
        technologies: ["Google Analytics", "Meta Ads", "Canva", "ChatGPT", "Mailchimp"],
        outcome: "Mengelola kampanye digital marketing dari awal hingga laporan.",
      },
      {
        label: "Intermediate Level",
        href: "/programs/ai-digital-marketing-bootcamp",
        description: "Marketing automation, performance marketing, dan AI-driven campaign optimization.",
        technologies: ["HubSpot", "Semrush", "Google Ads", "Meta Business", "n8n"],
        outcome: "Mengoptimalkan ROI kampanye digital menggunakan data dan AI.",
      },
    ],
  },
  {
    category: "Modern Cyber Security",
    description: "Pelajari keamanan siber dari dasar hingga ethical hacking dan penetration testing di era ancaman modern.",
    items: [
      {
        label: "Beginner Level",
        href: "/programs/modern-cyber-security",
        description: "Fondasi keamanan siber: networking, Linux, dan ancaman umum.",
        technologies: ["Linux", "Wireshark", "Nmap", "Kali Linux", "Metasploit"],
        outcome: "Memahami dan mengidentifikasi ancaman siber dasar.",
      },
      {
        label: "Intermediate — Ethical Hacking",
        href: "/programs/modern-cyber-security",
        description: "Penetration testing, vulnerability assessment, dan security auditing.",
        technologies: ["Burp Suite", "Metasploit", "OWASP", "Python", "Nessus"],
        outcome: "Melakukan penetration testing dan menulis laporan keamanan profesional.",
      },
    ],
  },
  {
    category: "AI Based Quality Assurance",
    description: "Jadi QA Engineer profesional dengan skill automation testing dan AI-assisted pipeline yang diakui industri.",
    items: [
      {
        label: "Manual & Automation QA",
        href: "/programs/ai-based-quality-assurance",
        description: "Testing fundamentals, test case design, dan pengenalan automation testing.",
        technologies: ["Selenium", "Postman", "Jira", "TestNG", "Cypress"],
        outcome: "Menulis test case dan melakukan API testing secara mandiri.",
      },
      {
        label: "AI-Powered QA Engineering",
        href: "/programs/ai-based-quality-assurance",
        description: "Automation framework modern dan AI-assisted testing pipeline.",
        technologies: ["Playwright", "Cypress", "Jest", "GitHub Actions", "Appium"],
        outcome: "Membangun framework automation testing end-to-end berbasis AI.",
      },
    ],
  },
  {
    category: "Program Khusus",
    description: "Program unik untuk game developer, anak-anak, profesional non-IT, dan yang ingin belajar dengan pendamping pribadi.",
    items: [
      {
        label: "AI-Integrated Game Development",
        href: "/programs/ai-game-development",
        description: "Desain dan pengembangan game 2D/3D dengan Unity dan integrasi AI.",
        technologies: ["Unity", "C#", "Blender", "ML-Agents", "Photon"],
        outcome: "Merilis game indie yang siap dipublikasikan di platform digital.",
      },
      {
        label: "Smart AI Coding for Kids",
        href: "/programs/smart-ai-coding-kids",
        description: "Belajar coding seru untuk anak usia 8–16 tahun dengan pendekatan visual dan game.",
        technologies: ["Scratch", "Python Basics", "MIT App Inventor", "Micro:bit"],
        outcome: "Membuat program dan game sederhana secara mandiri.",
      },
      {
        label: "Microsoft Office & AI Tools",
        href: "/programs",
        description: "Kuasai produktivitas kerja modern dengan Office 365 dan AI tools.",
        technologies: ["Excel", "PowerPoint", "Word", "Copilot", "ChatGPT"],
        outcome: "Meningkatkan produktivitas kerja harian menggunakan AI dan Office.",
      },
    ],
  },
];

