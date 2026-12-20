import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  FolderKanban,
  Images,
  Sparkles,
  Menu,
  X,
  Mail,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { contactInfo } from "../../data";

interface MainLayoutProps {
  children: ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: "home", path: "/", label: { en: "Overview", id: "Ringkasan" }, icon: LayoutDashboard },
  { id: "projects", path: "/projects", label: { en: "Projects", id: "Proyek" }, icon: FolderKanban },
  { id: "visual-archive", path: "/visual-archive", label: { en: "Visual Archive", id: "Arsip Visual" }, icon: Images },
  { id: "exp", path: "/exp", label: { en: "Lab / Exp", id: "Lab / Exp" }, icon: Sparkles },
];

export const MainLayout = ({
  children,
  activeTab,
  setActiveTab,
}: MainLayoutProps) => {
  const { language, toggleLanguage } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isJournalPage = location.pathname.startsWith("/journal");

  const resolvedTab =
    location.pathname === "/projects"
      ? "projects"
      : location.pathname === "/visual-archive"
        ? "visual-archive"
        : location.pathname === "/exp"
          ? "exp"
          : isJournalPage
            ? "home"
            : activeTab === "projects" || activeTab === "visual-archive" || activeTab === "exp"
              ? activeTab
              : "home";

  const handleNav = (id: string, path: string) => {
    setMobileMenuOpen(false);
    setActiveTab(id);
    navigate(path);
  };

  return (
    <div className="min-h-screen w-full bg-bg-primary text-text-primary flex flex-col lg:flex-row">
      {/* Desktop Left Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:fixed lg:inset-y-0 lg:left-0 lg:w-[290px] xl:w-[320px] bg-bg-primary border-r border-border-primary px-7 py-8 z-[150]">
        <div className="space-y-8">
          {/* Identity */}
          <div className="space-y-3">
            <Link
              to="/"
              onClick={() => setActiveTab("home")}
              className="block group"
            >
              <span className="text-[18px] font-medium tracking-tight text-text-primary group-hover:text-accent transition-colors">
                Mokhamad Dwihardik
              </span>
              <span className="block text-[12px] text-text-secondary mt-1">
                {language === "id"
                  ? "Cloud Ops, Infrastruktur IT & Web"
                  : "Cloud Ops, IT Infrastructure & Web"}
              </span>
            </Link>

            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface border border-border-primary text-[11px] font-mono text-text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Cloud Ops @ XLSmart</span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-mono text-text-secondary">
              <MapPin className="w-3.5 h-3.5 text-text-secondary/70" />
              <span>{contactInfo.location}</span>
            </div>
          </div>

          {/* Vertical Navigation */}
          <nav aria-label="Primary navigation" className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = resolvedTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id, item.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] transition-colors ${
                    isActive
                      ? "bg-surface text-text-primary border border-border-primary"
                      : "text-text-secondary hover:text-text-primary hover:bg-surface/60 border border-transparent"
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-accent" : "text-text-secondary"}`} />
                  <span>{language === "id" ? item.label.id : item.label.en}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Controls */}
        <div className="pt-6 border-t border-border-primary space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-text-secondary uppercase tracking-wider">
              {language === "id" ? "Bahasa" : "Language"}
            </span>
            <button
              onClick={toggleLanguage}
              aria-label="Toggle language"
              className="px-2.5 py-1 rounded-md bg-surface border border-border-primary text-[11px] font-mono uppercase text-text-primary hover:border-accent/60 transition-colors"
            >
              {language === "id" ? "ID / en" : "EN / id"}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${contactInfo.email}`}
              aria-label="Email"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md bg-surface border border-border-primary text-[11px] text-text-primary hover:border-accent/60 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
            <a
              href="https://github.com/MDwihardikKPutra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-md bg-surface border border-border-primary text-text-secondary hover:text-text-primary hover:border-accent/60 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/mokhamad-dwihardik-kusuma-putra-470854190/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-md bg-surface border border-border-primary text-text-secondary hover:text-text-primary hover:border-accent/60 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-[200] bg-bg-primary/95 backdrop-blur border-b border-border-primary">
        <div className="flex items-center justify-between px-4 h-14">
          <Link
            to="/"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveTab("home");
            }}
            className="text-[14px] font-medium tracking-tight text-text-primary"
          >
            M. Dwihardik
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              aria-label="Toggle language"
              className="px-2 py-1 rounded bg-surface border border-border-primary text-[10px] font-mono uppercase text-text-primary"
            >
              {language.toUpperCase()}
            </button>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="p-2 rounded bg-surface border border-border-primary text-text-primary"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden border-t border-border-primary bg-bg-primary"
            >
              <div className="px-4 py-3 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = resolvedTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNav(item.id, item.path)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] ${
                        isActive
                          ? "bg-surface text-text-primary border border-border-primary"
                          : "text-text-secondary border border-transparent"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-accent" : "text-text-secondary"}`} />
                      <span>{language === "id" ? item.label.id : item.label.en}</span>
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Scrollable Right Canvas */}
      <main className={`w-full min-w-0 flex-1 lg:pl-[290px] xl:pl-[320px] ${isJournalPage ? "pt-14 lg:pt-0 bg-white" : "pt-14 lg:pt-0 bg-bg-primary"}`}>
        {children}
      </main>
    </div>
  );
};
