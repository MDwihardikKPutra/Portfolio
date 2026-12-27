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
    summary: "Editorial landing page for an architecture studio.",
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
    summary: "Company profile site for a sustainable energy firm.",
    image: "/images/portfolio/oceanus.webp",
    href: "https://oceanusenergy.vercel.app/",
  },
  {
    name: "HRIS Six",
    tag: "Next.js · Prisma",
    summary: "HR platform covering employee attendance and payroll records.",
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
    summary: "Internal management platform for office workflows and document control.",
    image: "/images/portfolio/pge-system.webp",
  },
  {
    name: "ScaleUpGo",
    tag: "React · Web Services",
    summary: "Agency landing page presenting web development packages and contact flow.",
    image: "/images/portfolio/scaleupgo.webp",
    href: "https://scaleupgo.vercel.app/",
  },
  {
    name: "Brewhouse",
    tag: "React · Landing Page",
    summary: "Coffee shop landing page with menu highlights and store details.",
    image: "/images/portfolio/brewhouse.webp",
    href: "https://brewhouse-rho.vercel.app/",
  },
];

export const FULL_TECH_STACK: { group: string; items: string[] }[] = [
  {
    group: "Cloud",
    items: ["Tencent Cloud", "TKE", "TCOP", "Grafana", "APM", "CLS SQL"],
  },
  {
    group: "Infra",
    items: ["Linux", "Ubuntu 24.04", "Docker", "Nginx", "aaPanel", "TrueNAS Scale", "ZFS", "Nextcloud"],
  },
  {
    group: "Network",
    items: ["Cloudflare Zero Trust", "MikroTik", "VLAN", "SNI QoS", "SSH", "ESP32"],
  },
  {
    group: "Web & DB",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vite", "Laravel 11", "PHP", "REST API", "MySQL", "PostgreSQL", "Git"],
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
  medium: "https://medium.com/",
};
