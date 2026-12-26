export type SceneIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface ProjectItem {
  name: string;
  tag: string;
  summary: string;
  image: string;
  href?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    name: "Archi Studio",
    tag: "React · Editorial",
    summary: "Architectural studio landing page with minimalist aesthetics and editorial layouts.",
    image: "/images/portfolio/archi-studio.webp",
    href: "https://landing-page-archi-studio.vercel.app/",
  },
  {
    name: "Smart Finance Tracker",
    tag: "Next.js · PostgreSQL",
    summary: "Financial management system for tracking transactions and wealth growth.",
    image: "/images/portfolio/smart-finance.webp",
    href: "https://smart-finance-tracker-smoky.vercel.app/",
  },
  {
    name: "Oceanus Energy",
    tag: "React · Corporate",
    summary: "Corporate company profile focused on sustainable energy sector services.",
    image: "/images/portfolio/oceanus.webp",
    href: "https://oceanusenergy.vercel.app/",
  },
  {
    name: "HRIS Six",
    tag: "Next.js · Prisma",
    summary: "Human Resource Integration System with streamlined attendance and payroll.",
    image: "/images/portfolio/hris-six.webp",
    href: "https://hris-six-pi.vercel.app/",
  },
  {
    name: "PT Puri Ganesha Engineering",
    tag: "React · Full-Stack",
    summary: "Full-stack corporate website for an Indonesian engineering consultancy.",
    image: "/images/portfolio/pge-hero.webp",
    href: "https://pg-engineering.com",
  },
  {
    name: "PGE System",
    tag: "Laravel 11 · Enterprise",
    summary: "Integrated management platform for critical internal office workflows.",
    image: "/images/portfolio/pge-system.webp",
  },
  {
    name: "ScaleUpGo",
    tag: "React · Web Services",
    summary: "Web development agency landing page showcasing modern business solutions.",
    image: "/images/portfolio/scaleupgo.webp",
    href: "https://scaleupgo.vercel.app/",
  },
  {
    name: "Brewhouse",
    tag: "React · Landing Page",
    summary: "Modern coffee shop landing page with clean typography and interactive elements.",
    image: "/images/portfolio/brewhouse.webp",
    href: "https://brewhouse-rho.vercel.app/",
  },
];

export const SKILL_GROUPS = [
  { category: "Backend", items: "Laravel 11, PHP, RESTful API" },
  { category: "Frontend", items: "React, TypeScript, Tailwind CSS, Vite" },
  { category: "Database", items: "MySQL, PostgreSQL" },
  {
    category: "Infrastructure & Ops",
    items: "Tencent Cloud & TKE, Docker, TCOP/Grafana/CLS, TrueNAS, MikroTik, Zero Trust",
  },
];

export const JOURNALS = [
  {
    num: "01",
    date: "14 Jan 2026",
    readTime: "12 min read",
    title: "Advanced Traffic Management and Security with MikroTik QoS",
    summary: "SNI-based QoS prioritization, VLAN segmentation, and firewall hardening on MikroTik RouterOS.",
    image: "/images/portfolio/journals/mikrotik-qos.webp",
  },
  {
    num: "02",
    date: "29 Oct 2025",
    readTime: "10 min read",
    title: "Deploying Internal Dashboards with Ubuntu and aaPanel",
    summary: "Production deployment of internal web applications on Ubuntu 24.04 managed via aaPanel and Nginx.",
    image: "/images/portfolio/journals/ubuntu-aapanel.webp",
  },
  {
    num: "03",
    date: "28 Aug 2025",
    readTime: "12 min read",
    title: "Centralized Office Server with TrueNAS, Nextcloud, and Cloudflare Tunnel",
    summary: "Zero Trust office file server architecture using TrueNAS Scale, ZFS snapshots, and Nextcloud.",
    image: "/images/portfolio/journals/truenas-zero-trust.webp",
  },
  {
    num: "04",
    date: "04 Jun 2025",
    readTime: "8 min read",
    title: "IoT Key Management Hub with Google Workspace Integration",
    summary: "ESP32 biometric key cabinet integrated with Google Sheets logging and access control.",
    image: "/images/portfolio/journals/iot-key-management.webp",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Observe and isolate fast.",
    detail: "Monitor Tencent Cloud and Kubernetes TKE via TCOP, Grafana, and Tencent CLS SQL queries to isolate HTTP 5xx root causes.",
  },
  {
    num: "02",
    title: "Stabilize under strict SLA.",
    detail: "Audit P0 to P4 compliance across 100 to 120 tickets per month in SDMT TeleOWS with evidence-backed SLA pause reviews, IR, and MOM.",
  },
  {
    num: "03",
    title: "Build, automate, and document.",
    detail: "Standardize L0 handover SOPs, deploy Ubuntu/aaPanel dashboards, harden TrueNAS Zero Trust servers, and configure MikroTik QoS.",
  },
];

export const ARCHIVE_PLATES = Array.from({ length: 11 }, (_, i) => {
  const id = String(i + 1).padStart(2, "0");
  return {
    id,
    src: `/images/portfolio/photography/photo-${id}.webp`,
    alt: `Visual archive photograph ${id}`,
  };
});

export const CONTACT = {
  email: "dikokusumaputra@gmail.com",
  phone: "+62 878 5632 4656",
  whatsapp: "https://wa.me/6287856324656",
  linkedin: "https://www.linkedin.com/in/mokhamad-dwihardik-kusuma-putra-470854190/",
  github: "https://github.com/MDwihardikKPutra",
};

export const SCENE_CROSSHAIRS: { x: number; yVh: number; yPx: number }[] = [
  { x: 55.6, yVh: 59.8, yPx: 0 }, // 0: Home
  { x: 28, yVh: 0, yPx: 120 },    // 1: About
  { x: 21, yVh: 0, yPx: 120 },    // 2: Projects
  { x: 33, yVh: 0, yPx: 128 },    // 3: Log
  { x: 20, yVh: 0, yPx: 120 },    // 4: Archive
  { x: 38, yVh: 0, yPx: 136 },    // 5: Process
  { x: 28, yVh: 0, yPx: 120 },    // 6: Contact
];
