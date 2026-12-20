import { memo, useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, FileText, Globe, Server } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { contactInfo, getProjects, type Language } from "../../data";

type FilterCategory = "all" | "cloud" | "web" | "journals";

interface DossierItem {
  id: string;
  kind: "cloud" | "web" | "journals";
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  href: string;
  internal: boolean;
  meta: string;
}

const journalEntries = [
  {
    id: "mikrotik-qos",
    date: "Jan 2026",
    readTime: { en: "12 min read", id: "12 mnt baca" },
    title: {
      en: "MikroTik SNI QoS & Security",
      id: "MikroTik SNI QoS & Keamanan",
    },
    description: {
      en: "TLS SNI-based traffic classification, three-tier QoS, VLAN isolation, and WinBox hardening.",
      id: "Klasifikasi trafik berbasis TLS SNI, three-tier QoS, isolasi VLAN, dan pengamanan WinBox.",
    },
    image: "/Mikrotik/Screenshot 2026-01-14 101102.webp",
    tags: ["MikroTik", "QoS", "VLAN"],
    href: "/journal/mikrotik-qos",
  },
  {
    id: "ubuntu-aapanel",
    date: "Oct 2025",
    readTime: { en: "10 min read", id: "10 mnt baca" },
    title: {
      en: "Ubuntu 24.04 & aaPanel Deployment",
      id: "Deployment Ubuntu 24.04 & aaPanel",
    },
    description: {
      en: "Deploying internal project monitoring dashboards and HR systems on hardened Linux servers.",
      id: "Deployment dashboard monitoring proyek dan sistem HR internal di server Linux Ubuntu 24.04.",
    },
    image: "/Linux-Ubuntu/Screenshot 2025-10-29 164221.webp",
    tags: ["Ubuntu", "aaPanel", "Nginx"],
    href: "/journal/ubuntu-aapanel",
  },
  {
    id: "truenas-zero-trust",
    date: "Aug 2025",
    readTime: { en: "12 min read", id: "12 mnt baca" },
    title: {
      en: "TrueNAS & Cloudflare Zero Trust",
      id: "TrueNAS & Cloudflare Zero Trust",
    },
    description: {
      en: "Private Nextcloud server (PostgreSQL, Redis) with zero open inbound ports and ZFS snapshots.",
      id: "Server Nextcloud privat (PostgreSQL, Redis) tanpa port terbuka dengan snapshot ZFS harian.",
    },
    image: "/True-Nas/Screenshot 2025-10-02 155437.webp",
    tags: ["TrueNAS", "ZFS", "Zero Trust"],
    href: "/journal/truenas-zero-trust",
  },
  {
    id: "iot-key-management",
    date: "Jun 2025",
    readTime: { en: "8 min read", id: "8 mnt baca" },
    title: {
      en: "ESP32 IoT Key Management Hub",
      id: "Pusat Manajemen Kunci IoT ESP32",
    },
    description: {
      en: "Biometric key tracking hub integrated with real-time Google Workspace Sheets logging.",
      id: "Hub manajemen kunci biometrik ESP32 terintegrasi logging real-time Google Sheets.",
    },
    image: "/IOT-LOG.webp",
    tags: ["ESP32", "IoT", "Google API"],
    href: "/journal/iot-key-management",
  },
];

const skillGroups = [
  {
    label: { en: "Cloud & Governance", id: "Cloud & Tata Kelola" },
    items: ["Tencent Cloud & TKE", "Docker & kubectl", "TCOP / Grafana / CLS", "P0–P4 SLA & TeleOWS"],
  },
  {
    label: { en: "Infra & Network", id: "Infrastruktur & Jaringan" },
    items: ["Ubuntu / Debian", "MikroTik QoS & VLAN", "TrueNAS & ZFS", "Cloudflare Zero Trust"],
  },
  {
    label: { en: "Web & Automation", id: "Web & Otomasi" },
    items: ["React & TypeScript", "Laravel & PHP", "PostgreSQL / MySQL / Redis", "Bash & Python"],
  },
];

export const Home = memo(({ setActiveTab }: { setActiveTab?: (tab: string) => void }) => {
  const { language } = useAppContext();
  const [filter, setFilter] = useState<FilterCategory>("all");

  useEffect(() => {
    setActiveTab?.("home");
  }, [setActiveTab]);

  const items = useMemo<DossierItem[]>(() => {
    const lang = language as Language;
    const rawProjects = getProjects(lang);

    const projectItems: DossierItem[] = rawProjects.map((proj) => {
      const isInfraLike = proj.title === "PGE System";
      return {
        id: `proj-${proj.title.toLowerCase().replace(/\s+/g, "-")}`,
        kind: isInfraLike ? "cloud" : "web",
        title: proj.title,
        subtitle: proj.category,
        description: proj.description,
        image: proj.image || (proj.images && proj.images[0]) || "/placeholder.svg",
        tags: proj.tags.slice(0, 3),
        href: proj.link,
        internal: false,
        meta: isInfraLike ? "Internal System" : "Live Site",
      };
    });

    const journalItems: DossierItem[] = journalEntries.map((j) => ({
      id: `journal-${j.id}`,
      kind: "journals",
      title: lang === "id" ? j.title.id : j.title.en,
      subtitle: lang === "id" ? "Jurnal Teknis" : "Technical Journal",
      description: lang === "id" ? j.description.id : j.description.en,
      image: j.image,
      tags: j.tags,
      href: j.href,
      internal: true,
      meta: `${j.date} · ${lang === "id" ? j.readTime.id : j.readTime.en}`,
    }));

    return [...journalItems, ...projectItems];
  }, [language]);

  const filteredItems = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.kind === filter)),
    [filter, items]
  );

  const filterTabs: Array<{ id: FilterCategory; label: string; count: number }> = [
    { id: "all", label: language === "id" ? "Semua" : "All", count: items.length },
    { id: "cloud", label: "Cloud & Infra", count: items.filter((i) => i.kind === "cloud").length },
    { id: "web", label: "Web Apps", count: items.filter((i) => i.kind === "web").length },
    { id: "journals", label: language === "id" ? "Jurnal" : "Journals", count: items.filter((i) => i.kind === "journals").length },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-5 md:px-10 lg:px-12 py-10 md:py-14 space-y-16">
      {/* INTRO / HERO */}
      <section id="home" className="space-y-8">
        <div className="space-y-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent">
            {language === "id"
              ? "Cloud Operations · Infrastruktur IT · Web"
              : "Cloud Operations · IT Infrastructure · Web"}
          </p>
          <h1 className="text-[30px] sm:text-[38px] md:text-[44px] leading-[1.12] font-medium tracking-tight text-text-primary max-w-3xl">
            {language === "id"
              ? "Membuat sistem berjalan stabil, lalu menjadikannya berdampak."
              : "Making things work, then making them matter."}
          </h1>
          <p className="text-[15px] md:text-[16px] leading-relaxed text-text-secondary max-w-2xl">
            {language === "id"
              ? "Saat ini menangani operasional cloud enterprise untuk XLSmart di Tencent Cloud (TKE, TCOP, Grafana, Tencent CLS) beserta tata kelola SLA P0–P4 dan RCA 5xx — dengan latar belakang membangun server Linux, private cloud TrueNAS + Cloudflare Zero Trust, jaringan MikroTik, dan aplikasi web internal."
              : "Currently managing enterprise cloud workloads for XLSmart on Tencent Cloud (TKE, TCOP, Grafana, Tencent CLS), P0–P4 SLA governance, and 5xx root cause analysis — backed by experience engineering Linux servers, TrueNAS private clouds with Cloudflare Zero Trust, MikroTik networks, and internal web apps."}
          </p>
        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: "100–120", label: language === "id" ? "Tiket SLA / bulan" : "SLA tickets / month" },
            { value: "P0–P4", label: language === "id" ? "Tata kelola SLA & TeleOWS" : "SLA governance & TeleOWS" },
            { value: "24×7", label: language === "id" ? "Monitoring TKE & RCA 5xx" : "TKE monitoring & 5xx RCA" },
          ].map((stat) => (
            <div
              key={stat.value}
              className="rounded-xl bg-surface border border-border-primary px-4 py-3.5"
            >
              <div className="text-[20px] font-medium tracking-tight text-text-primary font-mono">
                {stat.value}
              </div>
              <div className="text-[12px] text-text-secondary mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-text-primary text-bg-primary text-[13px] font-medium hover:opacity-90 transition-opacity"
          >
            <Mail className="w-4 h-4" />
            <span>{contactInfo.email}</span>
          </a>
          <a
            href="https://www.linkedin.com/in/mokhamad-dwihardik-kusuma-putra-470854190/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface border border-border-primary text-[13px] text-text-primary hover:border-accent/60 transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-4 h-4 text-text-secondary" />
          </a>
        </div>
      </section>

      {/* EXPERIENCE (Open by default) */}
      <section id="experience" className="pt-10 border-t border-border-primary space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-[20px] md:text-[22px] font-medium tracking-tight text-text-primary">
            {language === "id" ? "Pengalaman" : "Experience"}
          </h2>
          <span className="text-[11px] font-mono text-text-secondary">
            D4 Informatics · 2020–2024
          </span>
        </div>

        <div className="space-y-4">
          <article className="rounded-xl bg-surface border border-border-primary p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="text-[15px] md:text-[16px] font-medium text-text-primary">
                L1 Technical Support / Cloud Operations (BOT Project)
              </h3>
              <span className="text-[11px] font-mono text-accent shrink-0">
                {language === "id" ? "Jun 2026 – Sekarang" : "Jun 2026 – Present"}
              </span>
            </div>
            <p className="text-[12px] font-mono text-text-secondary">
              PT XLSMART Telecom Sejahtera Tbk · Jakarta
            </p>
            <ul className="space-y-1.5 text-[14px] leading-relaxed text-text-secondary list-disc pl-4">
              <li>
                {language === "id"
                  ? "Memantau workload produksi di Tencent Cloud dan TKE via TCOP & Grafana (CPU, memori, disk)."
                  : "Monitor production workloads on Tencent Cloud and TKE via TCOP & Grafana (CPU, memory, disk)."}
              </li>
              <li>
                {language === "id"
                  ? "Investigasi HTTP 5xx lewat APM trace, query SQL Tencent CLS, dan diagnostik kubectl untuk RCA L2/DevOps."
                  : "Investigate HTTP 5xx errors via APM traces, Tencent CLS SQL queries, and kubectl diagnostics for L2/DevOps RCA."}
              </li>
              <li>
                {language === "id"
                  ? "Audit kepatuhan SLA P0–P4 untuk 100–120 tiket/bulan di SDMT TeleOWS, IR & MOM, dan PIC handover L0 ke tim Huawei."
                  : "Audit P0–P4 SLA compliance across 100–120 tickets/mo in SDMT TeleOWS, IR & MOM authoring, and L0 handover PIC to Huawei."}
              </li>
            </ul>
          </article>

          <article className="rounded-xl bg-surface border border-border-primary p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="text-[15px] md:text-[16px] font-medium text-text-primary">
                IT Staff & Document Control
              </h3>
              <span className="text-[11px] font-mono text-text-secondary shrink-0">
                Apr 2025 – Jun 2026
              </span>
            </div>
            <p className="text-[12px] font-mono text-text-secondary">
              PT Puri Ganesha Engineering · Jakarta
            </p>
            <ul className="space-y-1.5 text-[14px] leading-relaxed text-text-secondary list-disc pl-4">
              <li>
                {language === "id"
                  ? "Membangun private cloud TrueNAS Scale & Nextcloud di balik Cloudflare Zero Trust Tunnel dengan snapshot ZFS harian."
                  : "Built an on-prem TrueNAS Scale & Nextcloud server behind Cloudflare Zero Trust Tunnel with daily ZFS snapshots."}
              </li>
              <li>
                {language === "id"
                  ? "Deploy dua aplikasi web internal di Ubuntu 24.04 + aaPanel, serta QoS SNI MikroTik, VLAN, dan hub kunci biometrik ESP32."
                  : "Deployed two internal web apps on Ubuntu 24.04 + aaPanel, plus MikroTik SNI QoS, VLANs, and an ESP32 biometric key hub."}
              </li>
            </ul>
          </article>
        </div>

        {/* Core Stack */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          {skillGroups.map((group) => (
            <div key={group.label.en} className="rounded-xl bg-bg-primary border border-border-primary p-4 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-text-secondary">
                {language === "id" ? group.label.id : group.label.en}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-1 rounded bg-surface border border-border-primary text-[11px] text-text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FILTERABLE WORK & JOURNALS INDEX */}
      <section id="work" className="pt-10 border-t border-border-primary space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-[20px] md:text-[22px] font-medium tracking-tight text-text-primary">
            {language === "id" ? "Karya & Jurnal" : "Work & Journals"}
          </h2>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter work">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-mono transition-colors border ${
                    active
                      ? "bg-text-primary text-bg-primary border-text-primary"
                      : "bg-surface text-text-secondary border-border-primary hover:text-text-primary hover:border-text-secondary/40"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const KindIcon =
              item.kind === "journals" ? FileText : item.kind === "cloud" ? Server : Globe;
            const hasExternalLink = !item.internal && item.href && item.href !== "#";

            const cardBody = (
              <div className="h-full rounded-xl bg-surface border border-border-primary overflow-hidden flex flex-col group hover:border-accent/60 transition-colors">
                <div className="w-full aspect-[16/9] bg-bg-primary overflow-hidden border-b border-border-primary">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-text-secondary">
                      <span className="inline-flex items-center gap-1.5">
                        <KindIcon className="w-3.5 h-3.5 text-accent" />
                        <span>{item.subtitle}</span>
                      </span>
                      <span className="shrink-0">{item.meta}</span>
                    </div>
                    <h3 className="text-[15px] md:text-[16px] font-medium text-text-primary group-hover:text-accent transition-colors flex items-start justify-between gap-2">
                      <span>{item.title}</span>
                      {(item.internal || hasExternalLink) && (
                        <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5 text-text-secondary group-hover:text-accent transition-colors" />
                      )}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-text-secondary line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-bg-primary border border-border-primary text-[10px] font-mono text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="h-full"
              >
                {item.internal ? (
                  <Link to={item.href} className="block h-full">
                    {cardBody}
                  </Link>
                ) : hasExternalLink ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {cardBody}
                  </a>
                ) : (
                  <div className="h-full">{cardBody}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-8 border-t border-border-primary flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[12px] text-text-secondary">
        <span>{contactInfo.copyright}</span>
        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
          <a href={`mailto:${contactInfo.email}`} className="hover:text-text-primary transition-colors">
            {contactInfo.email}
          </a>
          <Link to="/visual-archive" className="hover:text-text-primary transition-colors">
            Visual Archive
          </Link>
          <Link to="/exp" className="hover:text-text-primary transition-colors">
            Lab / Exp
          </Link>
        </div>
      </footer>
    </div>
  );
});

Home.displayName = "Home";
