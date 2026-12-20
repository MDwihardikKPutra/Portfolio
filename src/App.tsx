import { useLocation, Routes, Route, BrowserRouter } from "react-router-dom";
import { useEffect, useState, useCallback, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home } from "./pages/Home/Home";
// Secondary Pages (Lazy loaded for bundle splitting)
const VisualArchive = lazy(() => import("./pages/Gallery/VisualArchive"));
const ProjectsPage = lazy(() => import("./pages/Projects/ProjectsPage"));
const Exp = lazy(() => import("./pages/Exp/Exp"));
const IoTKeyManagement = lazy(() => import("./pages/Journals/IoTKeyManagement").then(m => ({ default: m.IoTKeyManagement })));
const TrueNASZeroTrust = lazy(() => import("./pages/Journals/TrueNASZeroTrust").then(m => ({ default: m.TrueNASZeroTrust })));
const UbuntuAAPanel = lazy(() => import("./pages/Journals/UbuntuAAPanel").then(m => ({ default: m.UbuntuAAPanel })));
const MikrotikQoS = lazy(() => import("./pages/Journals/MikrotikQoS").then(m => ({ default: m.MikrotikQoS })));

import { MainLayout } from "./components/Layout/MainLayout";

import "./index.css";

const AppRoutes = () => {
  const [activeTab, setActiveTab] = useState("home");
  const handleSetActiveTab = useCallback((tab: string) => {
    setActiveTab(tab);
  }, []);
  const location = useLocation();

  const pageVariants = {
    initial: { opacity: 0, y: 6 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.28, ease: "easeOut" as const },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.16, ease: "easeIn" as const },
    },
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent selection:text-bg-primary">
      <MainLayout activeTab={activeTab} setActiveTab={handleSetActiveTab}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full"
          >
            <Suspense fallback={<div className="w-full min-h-screen bg-bg-primary" />}>
              <Routes location={location}>
                <Route path="/" element={<Home setActiveTab={handleSetActiveTab} />} />
                <Route path="/home" element={<Home setActiveTab={handleSetActiveTab} />} />
                <Route path="/visual-archive" element={<VisualArchive />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/exp" element={<Exp />} />
                <Route path="/journal/iot-key-management" element={<IoTKeyManagement />} />
                <Route path="/journal/truenas-zero-trust" element={<TrueNASZeroTrust />} />
                <Route path="/journal/ubuntu-aapanel" element={<UbuntuAAPanel />} />
                <Route path="/journal/mikrotik-qos" element={<MikrotikQoS />} />
                <Route path="*" element={<Home setActiveTab={handleSetActiveTab} />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </MainLayout>
    </div>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 180);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
