import { createContext, useContext, ReactNode } from "react";
import { useLanguage } from "../hooks/useLanguage";
import { translations, type Translations } from "../translations";

interface AppContextType {
  language: string;
  toggleLanguage: () => void;
  t: Translations;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];

  return (
    <AppContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
