export type Language = "en" | "id";

export interface Translations {
  project1Category: string;
  project1Desc: string;
  project2Category: string;
  project2Desc: string;
  archiStudioCategory: string;
  archiStudioDesc: string;
  smartFinanceCategory: string;
  smartFinanceDesc: string;
  oceanusCategory: string;
  oceanusDesc: string;
  hrisCategory: string;
  hrisDesc: string;
  scaleupCategory: string;
  scaleupDesc: string;
  brewhouseCategory: string;
  brewhouseDesc: string;
  backendDev: string;
  frontendDev: string;
  databaseMgmt: string;
  infrastructureCategory: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    project1Category: "Corporate Website",
    project1Desc: "Full-stack corporate website for leading Indonesian engineering consultancy.",
    project2Category: "Enterprise Platform",
    project2Desc: "Integrated Management Platform for managing critical office workflows.",
    archiStudioCategory: "Architectural Studio",
    archiStudioDesc: "High-end architectural landing page with Japanese minimalist aesthetics and editorial layouts.",
    smartFinanceCategory: "Finance Management",
    smartFinanceDesc: "AI-powered financial management system for tracking transactions and wealth growth.",
    oceanusCategory: "Corporate Website",
    oceanusDesc: "High-impact corporate company profile with a focus on sustainable energy sector services.",
    hrisCategory: "HR Management",
    hrisDesc: "Compact Human Resource Integration System with streamlined attendance and payroll.",
    scaleupCategory: "Web Development Agency",
    scaleupDesc: "Boutique web development agency landing page showcasing modern tech solutions for businesses.",
    brewhouseCategory: "Landing Page",
    brewhouseDesc: "Modern coffee shop landing page with sophisticated design aesthetics and interactive elements.",
    backendDev: "Backend Development",
    frontendDev: "Frontend Development",
    databaseMgmt: "Database Management",
    infrastructureCategory: "Infrastructure & Operations",
  },
  id: {
    project1Category: "Website Perusahaan",
    project1Desc: "Website perusahaan full-stack untuk konsultan teknik terkemuka di Indonesia.",
    project2Category: "Platform Enterprise",
    project2Desc: "Integrated Management Platform untuk mengelola alur kerja kantor yang kritis.",
    archiStudioCategory: "Studio Arsitektur",
    archiStudioDesc: "Landing page arsitektur kelas atas dengan estetika minimalis Jepang dan tata letak editorial.",
    smartFinanceCategory: "Manajemen Keuangan",
    smartFinanceDesc: "Sistem manajemen keuangan berbasis AI untuk melacak transaksi dan pertumbuhan aset.",
    oceanusCategory: "Website Perusahaan",
    oceanusDesc: "Profil perusahaan berdampak tinggi dengan fokus pada layanan sektor energi berkelanjutan.",
    hrisCategory: "Manajemen SDM",
    hrisDesc: "Sistem Integrasi Sumber Daya Manusia ringkas dengan absensi dan penggajian terstruktur.",
    scaleupCategory: "Agensi Web Development",
    scaleupDesc: "Landing page agensi pengembangan web butik yang menampilkan solusi teknologi modern.",
    brewhouseCategory: "Landing Page",
    brewhouseDesc: "Landing page kedai kopi modern dengan estetika desain elegan dan elemen interaktif.",
    backendDev: "Pengembangan Backend",
    frontendDev: "Pengembangan Frontend",
    databaseMgmt: "Manajemen Database",
    infrastructureCategory: "Infrastruktur & Operasional",
  },
};
