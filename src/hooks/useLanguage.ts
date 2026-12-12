import { useState, useEffect } from "react";
import type { Language } from "../translations";

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("language");
      if (saved === "en" || saved === "id") {
        setLanguage(saved);
      } else {
        localStorage.setItem("language", "en");
      }
    } catch {
      // Storage blocked (private browsing / restricted WebView); default stays "en"
    }
  }, []);

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === "en" ? "id" : "en";
      try {
        localStorage.setItem("language", next);
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  return { language, setLanguage, toggleLanguage };
};

