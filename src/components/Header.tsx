import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Sun, Moon, Menu } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

type Lang = "en" | "fr" | "ar" | "es" | "pt";

// Simple language hook that syncs with the landing page
const useLanguage = () => {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = localStorage.getItem("lang5") as Lang | null;
    if (stored && ["en", "fr", "ar", "es", "pt"].includes(stored)) return stored;
    const nav = (navigator.language || "en").toLowerCase();
    if (nav.startsWith("fr")) return "fr";
    if (nav.startsWith("es")) return "es";
    if (nav.startsWith("ar")) return "ar";
    if (nav.startsWith("pt")) return "pt";
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("lang5", lang);
    // Trigger a custom event to notify other components
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
  }, [lang]);

  const t = {
    features: lang === "fr" ? "Fonctionnalités" : lang === "es" ? "Funciones" : lang === "ar" ? "الميزات" : lang === "pt" ? "Recursos" : "Features",
    solutions: lang === "fr" ? "Solutions" : lang === "es" ? "Soluciones" : lang === "ar" ? "الحلول" : lang === "pt" ? "Soluções" : "Solutions",
    security: lang === "fr" ? "Sécurité" : lang === "es" ? "Seguridad" : lang === "ar" ? "الأمان" : lang === "pt" ? "Segurança" : "Security",
    contact: lang === "fr" ? "Contact" : lang === "es" ? "Contacto" : lang === "ar" ? "اتصل بنا" : lang === "pt" ? "Contato" : "Contact",
  };

  return { lang, setLang, t };
};

/* ------------------------- Minimal Theme Toggle ------------------------- */
const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Light mode" : "Dark mode"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700
                 hover:bg-slate-50 shadow-sm
                 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
    >
      {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
};

/* --------------------------- Language Dropdown -------------------------- */
const LangDropdown: React.FC<{ lang: Lang; onChange: (l: Lang) => void }> = ({ lang, onChange }) => {
  return (
    <label className="relative inline-block">
      <span className="sr-only">Language</span>
      <select
        value={lang}
        onChange={(e) => onChange(e.target.value as Lang)}
        className="h-10 appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-700 shadow-sm
                   focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6FD1]
                   dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        aria-label="Language"
      >
        <option value="en">English</option>
        <option value="fr">Français</option>
        <option value="es">Español</option>
        <option value="ar">العربية</option>
        <option value="pt">Português</option>
      </select>
      <span
        aria-hidden
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400"
      >
        ▾
      </span>
    </label>
  );
};

/* ------------------------------- Header -------------------------------- */
const Header: React.FC = () => {
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();
  const dir = useMemo<"ltr" | "rtl">(
    () => (document?.documentElement?.getAttribute("dir") as "ltr" | "rtl") || "ltr",
    []
  );

  const go = (to: string) => navigate(to);
  const handleDemo = () => go("/demo");
  const handleContact = () => go("/contact");
  const handleLogoClick = () => go("/");

  // Compact label for the Demo button by language
  const demoLabel =
    lang === "fr" ? "Démo" : lang === "es" ? "Demo" : lang === "ar" ? "عرض تجريبي" : "Demo";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60
                       dark:border-slate-800/70 dark:bg-slate-950/70">
      {/* Use a 3-column layout to lock alignment: logo | nav | controls */}
      <nav
        className={`max-w-7xl mx-auto px-4 sm:px-6 ${dir === "rtl" ? "md:flex-row-reverse" : ""}`}
        aria-label="main"
      >
        <div className="grid grid-cols-3 items-center h-16">
          {/* Left: Brand (or right in RTL) */}
          <div className={`flex ${dir === "rtl" ? "justify-end" : "justify-start"} items-center`}>
            <button
              onClick={handleLogoClick}
              className="hover:opacity-80 transition-opacity"
              aria-label="Go to home page"
            >
              <img
                src="/images/Jure logo.png"
                alt="JURE"
                className="h-8 w-auto object-contain"
                loading="eager"
                decoding="async"
              />
            </button>
          </div>

          {/* Center: Primary nav (hidden on small screens) */}
          <div className="hidden md:flex items-center justify-center gap-6 text-sm">
            <button
              onClick={() => go("/features")}
              className="leading-none hover:text-[#64499D] dark:hover:text-[#8B6FD1] transition-colors"
            >
              {t.features}
            </button>
            <button
              onClick={() => go("/solutions")}
              className="leading-none hover:text-[#64499D] dark:hover:text-[#8B6FD1] transition-colors"
            >
              {t.solutions}
            </button>
            <button
              onClick={() => go("/security")}
              className="leading-none hover:text-[#64499D] dark:hover:text-[#8B6FD1] transition-colors"
            >
              {t.security}
            </button>
            <button
              onClick={handleContact}
              className="leading-none hover:text-[#64499D] dark:hover:text-[#8B6FD1] transition-colors"
            >
              {t.contact}
            </button>
          </div>

          {/* Right: Controls (or left in RTL) */}
          <div className={`flex ${dir === "rtl" ? "justify-start" : "justify-end"} items-center gap-2 sm:gap-3`}>
            {/* Mobile menu placeholder (keeps alignment; wire later if needed) */}
            <button
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700
                         hover:bg-slate-50 shadow-sm
                         dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>

            <LangDropdown lang={lang as Lang} onChange={setLang as (l: Lang) => void} />
            <ThemeToggle />
            <Button
              onClick={handleDemo}
              className="h-10 px-4 text-sm font-medium bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-900 hover:to-slate-800
                         text-white
                         dark:from-[#64499D] dark:to-[#4D3680] dark:hover:from-[#4D3680] dark:hover:to-[#3E2D71]"
            >
              {demoLabel}
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
