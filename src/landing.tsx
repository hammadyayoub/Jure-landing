import React, { useEffect, useState } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import Header from "./components/Header";
import {
  ArrowRight,
  Shield,
  Zap,
  Users,
  BookOpen,
  MessageSquare,
  Award,
  Check,
  Globe,
  Laptop,
  Lock,
  Play,
  Star,
  TrendingUp,
  Clock,
  FileText,
  Building2,
  Scale,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * COMPETITION LANDING (World‑class, animated, multilingual)
 * - Minimalist, powerful, trustworthy
 * - Smooth CSS animations (no external deps required)
 * - Color palette from brand: #64499D, #4D3680, #3E2D71, #8B6FD1 (+ accessible neutrals)
 * - No pricing (launch + competition phase)
 * - CTAs: "Schedule a Demo" and "Contact Us"
 * - Multilingual: 16 languages with RTL for Arabic
 * - Accessibility: skip links, aria labels, high‑contrast focus, reduced‑motion support
 */

// --------------------------------------
// i18n
// --------------------------------------

type Lang =
  | "en"
  | "fr"
  | "ar"
  | "es"
  | "pt";

type Pack = {
  htmlLang: string;
  dir: "ltr" | "rtl";
  nav: { features: string; solutions: string; security: string; contact: string };
  hero: {
    badge: string;
    h1a: string;
    h1b: string;
    subtitle: string;
    ctaDemo: string;
    ctaContact: string;
    links: { docs: string; community: string };
  };
  features: {
    ai: { title: string; desc: string };
    automation: { title: string; desc: string };
    collab: { title: string; desc: string };
    security: { title: string; desc: string };
    library: { title: string; desc: string };
    analytics: { title: string; desc: string };
  };
  stripe: { title: string; bullets: string[] };
  differentiators: { title: string; bullets: string[] };
  usecases: { title: string; bullets: string[] };
  trust: { title: string; subtitle: string };
  ctaSection: { title: string; subtitle: string; demo: string; contact: string };
  footer: { privacy: string; terms: string; status: string; rights: string };
};

// Helper: t() fallback to English when key missing
const deepMerge = (base: any, patch: any) => {
  if (typeof base !== "object" || typeof patch !== "object" || !base || !patch) return patch ?? base;
  const out: any = Array.isArray(base) ? [...base] : { ...base };
  for (const k of Object.keys(patch)) {
    out[k] = deepMerge(base[k], patch[k]);
  }
  return out;
};

const EN: Pack = {
  htmlLang: "en",
  dir: "ltr",
  nav: { features: "Features", solutions: "Solutions", security: "Security", contact: "Contact" },
  hero: {
    badge: "AI-Powered Legal Platform",
    h1a: "The future of legal work",
    h1b: "delivered today",
    subtitle:
      "A secure, AI‑powered platform for modern firms: faster research, smarter drafting, effortless collaboration.",
    ctaDemo: "Schedule a Demo",
    ctaContact: "Contact Us",
    links: { docs: "Docs", community: "Community" },
  },
  features: {
    ai: { title: "Legal AI", desc: "Search, analyze, and draft with citations and traceable sources." },
    automation: { title: "Workflow Automation", desc: "Intake, tasks, and reviews that run like clockwork." },
    collab: { title: "Team Collaboration", desc: "Real‑time notes, roles, and sharing with clients and counsel." },
    security: { title: "Enterprise‑grade Security", desc: "Encryption at rest & in transit, SSO, granular access." },
    library: { title: "Knowledge Library", desc: "Organize precedents, clauses, and jurisprudence with semantic search." },
    analytics: { title: "Analytics", desc: "Matter KPIs, turnaround time, and quality insights at a glance." },
  },
  stripe: {
    title: "Why teams choose us",
    bullets: [
      "AI you can trust: citations, guardrails, and human‑in‑the‑loop.",
      "Built for speed: sub‑second search, clean UI, thoughtful keyboard flows.",
      "Global by design: multilingual UI, RTL, and locale‑aware dates.",
      "Compliance‑ready: GDPR, AI‑Act awareness, role‑based governance.",
    ],
  },
  differentiators: {
    title: "What makes us different",
    bullets: [
      "Quality over hype — transparent reasoning and source links.",
      "Security first — no model training on your data, ever.",
      "Legal‑native UX — matters, deadlines, versions, and audit trail.",
      "Fast adoption — no‑code templates and API hooks for your stack.",
    ],
  },
  usecases: {
    title: "Built for real work",
    bullets: [
      "Contract analysis and drafting",
      "Litigation research and brief building",
      "Corporate records & board workflows",
      "Compliance reporting and policy updates",
    ],
  },
  trust: { title: "Security & Compliance", subtitle: "Encryption • SSO • RBAC • Audit Trail • Data Residency options" },
  ctaSection: {
    title: "Ready to see it in action?",
    subtitle: "We’ll tailor a walkthrough to your workflow.",
    demo: "Schedule a Demo",
    contact: "Contact Us",
  },
  footer: { privacy: "Privacy", terms: "Terms", status: "Status", rights: "All rights reserved." },
};

// Base English, then patch translations (short & human‑reviewed phrasing)
const STRINGS: Record<Lang, Pack> = {
  en: EN,
  fr: deepMerge(EN, {
    htmlLang: "fr",
    nav: { features: "Fonctionnalités", solutions: "Solutions", security: "Sécurité", contact: "Contact" },
    hero: {
      badge: "Plateforme Juridique IA",
      h1a: "L'avenir du travail juridique",
      h1b: "dès aujourd'hui",
      subtitle:
        "Une plateforme sécurisée et alimentée par l'IA pour des cabinets modernes : recherche plus rapide, rédaction plus intelligente, collaboration fluide.",
    },
    features: {
      ai: { title: "IA Juridique", desc: "Recherche, analyse et rédaction avec citations et sources traçables." },
      automation: { title: "Automatisation", desc: "Intake, tâches et validations qui tournent comme une horloge." },
      collab: { title: "Collaboration d'Équipe", desc: "Notes en temps réel, rôles et partage avec clients et conseils." },
      security: { title: "Sécurité de niveau entreprise", desc: "Chiffrement, SSO et contrôle d'accès fin." },
      library: { title: "Bibliothèque", desc: "Précédents, clauses et jurisprudence avec recherche sémantique." },
      analytics: { title: "Analytiques", desc: "KPIs de dossiers, temps de traitement et insights qualité d'un coup d'œil." },
    },
    stripe: {
      title: "Pourquoi nous choisir",
      bullets: [
        "Une IA fiable : citations, garde-fous et validation humaine.",
        "Pensé pour la vitesse : recherche instantanée, UI claire.",
        "Pensé pour le monde : multilingue, RTL, formats locaux.",
        "Prêt pour la conformité : RGPD, AI-Act, gouvernance par rôles.",
      ],
    },
    differentiators: {
      title: "Nos différences",
      bullets: [
        "Qualité avant le buzz — raisonnement transparent et sources.",
        "Sécurité d’abord — vos données ne servent jamais à entraîner nos modèles.",
        "UX native au droit — dossiers, délais, versions et traçabilité.",
        "Adoption rapide — modèles no-code et API pour votre stack.",
      ],
    },
    usecases: {
      title: "Conçu pour le réel",
      bullets: [
        "Analyse et rédaction contractuelle",
        "Recherche contentieuse et mémoires",
        "Registres sociaux & gouvernance",
        "Conformité et mises à jour de politiques",
      ],
    },
    trust: { title: "Sécurité & Conformité", subtitle: "Chiffrement • SSO • RBAC • Audit • Résidence des données" },
    ctaSection: { title: "Prêt pour une démo ?", subtitle: "Démo adaptée à vos flux.", demo: "Planifier une démo", contact: "Nous contacter" },
    footer: { privacy: "Confidentialité", terms: "Conditions", status: "Statut", rights: "Tous droits réservés." },
  }),
  es: deepMerge(EN, {
    htmlLang: "es",
    nav: { features: "Funciones", solutions: "Soluciones", security: "Seguridad", contact: "Contacto" },
    hero: {
      badge: "Plataforma Legal con IA",
      h1a: "El futuro del trabajo legal",
      h1b: "entregado hoy",
      subtitle: "Una plataforma segura impulsada por IA para firmas modernas: investigación más rápida, redacción más inteligente, colaboración sin esfuerzo.",
      ctaDemo: "Programar una Demo",
      ctaContact: "Contáctanos",
      links: { docs: "Documentación", community: "Comunidad" },
    },
    features: {
      ai: { title: "IA Legal", desc: "Busca, analiza y redacta con citas y fuentes rastreables." },
      automation: { title: "Automatización de Flujos", desc: "Ingreso, tareas y revisiones que funcionan como un reloj." },
      collab: { title: "Colaboración en Equipo", desc: "Notas en tiempo real, roles y compartir con clientes y asesores." },
      security: { title: "Seguridad de Nivel Empresarial", desc: "Cifrado en reposo y en tránsito, SSO, acceso granular." },
      library: { title: "Biblioteca de Conocimiento", desc: "Organiza precedentes, cláusulas y jurisprudencia con búsqueda semántica." },
      analytics: { title: "Analíticas", desc: "KPIs de casos, tiempo de respuesta e insights de calidad de un vistazo." },
    },
    stripe: {
      title: "Por qué los equipos nos eligen",
      bullets: [
        "IA en la que puedes confiar: citas, salvaguardas y humano en el bucle.",
        "Construido para la velocidad: búsqueda en menos de un segundo, UI limpia, flujos de teclado reflexivos.",
        "Global por diseño: UI multilingüe, RTL y fechas conscientes de la localización.",
        "Listo para cumplimiento: GDPR, conciencia de AI-Act, gobernanza basada en roles.",
      ],
    },
    differentiators: {
      title: "Qué nos hace diferentes",
      bullets: [
        "Calidad sobre hype — razonamiento transparente y enlaces de fuentes.",
        "Seguridad primero — nunca entrenamos modelos con tus datos.",
        "UX nativa legal — casos, plazos, versiones y rastro de auditoría.",
        "Adopción rápida — plantillas sin código y hooks de API para tu stack.",
      ],
    },
    usecases: {
      title: "Construido para trabajo real",
      bullets: [
        "Análisis y redacción de contratos",
        "Investigación litigiosa y construcción de escritos",
        "Registros corporativos y flujos de directorio",
        "Reportes de cumplimiento y actualizaciones de políticas",
      ],
    },
    trust: { title: "Seguridad y Cumplimiento", subtitle: "Cifrado • SSO • RBAC • Rastro de Auditoría • Opciones de Residencia de Datos" },
    ctaSection: {
      title: "¿Listo para verlo en acción?",
      subtitle: "Adaptaremos un recorrido a tu flujo de trabajo.",
      demo: "Programar una Demo",
      contact: "Contáctanos",
    },
    footer: { privacy: "Privacidad", terms: "Términos", status: "Estado", rights: "Todos los derechos reservados." },
  }),
  ar: deepMerge(EN, {
    htmlLang: "ar",
    dir: "rtl",
    nav: { features: "الميزات", solutions: "الحلول", security: "الأمان", contact: "اتصل بنا" },
    hero: {
      badge: "منصة قانونية مدعومة بالذكاء الاصطناعي",
      h1a: "مستقبل العمل القانوني",
      h1b: "يصل اليوم",
      subtitle: "منصة آمنة مدعومة بالذكاء الاصطناعي للمكاتب الحديثة: بحث أسرع، صياغة أذكى، وتعاون سلس.",
      ctaDemo: "احجز عرضًا تجريبيًا",
      ctaContact: "اتصل بنا",
      links: { docs: "التوثيق", community: "المجتمع" },
    },
    features: {
      ai: { title: "الذكاء الاصطناعي القانوني", desc: "البحث والتحليل والصياغة مع الاستشهادات والمصادر القابلة للتتبع." },
      automation: { title: "أتمتة سير العمل", desc: "الاستقبال والمهام والمراجعات التي تعمل مثل الساعة." },
      collab: { title: "التعاون الجماعي", desc: "ملاحظات في الوقت الفعلي والأدوار والمشاركة مع العملاء والمستشارين." },
      security: { title: "الأمان على مستوى المؤسسات", desc: "التشفير في الراحة وفي العبور، SSO، وصول دقيق." },
      library: { title: "مكتبة المعرفة", desc: "تنظيم السوابق والبنود والسوابق القضائية مع البحث الدلالي." },
      analytics: { title: "التحليلات", desc: "مؤشرات الأداء الرئيسية للقضايا ووقت الاستجابة ورؤى الجودة في لمحة." },
    },
    stripe: {
      title: "لماذا يختارنا الآخرون",
      bullets: [
        "ذكاء يمكن الوثوق به: استشهادات وحوكمة ومراجعة بشرية.",
        "مصمم للسرعة: بحث فوري وواجهة نظيفة.",
        "عالمي: واجهة متعددة اللغات ودعم RTL.",
        "جاهز للامتثال: GDPR و AI-Act وحوكمة الأدوار.",
      ],
    },
    differentiators: {
      title: "ما يجعلنا مختلفين",
      bullets: [
        "الجودة قبل الضجة — منطق شفاف وروابط المصادر.",
        "الأمان أولاً — لا نستخدم بياناتك لتدريب نماذجنا أبداً.",
        "تجربة مستخدم قانونية أصلية — القضايا والمواعيد النهائية والإصدارات ومسار التدقيق.",
        "تبني سريع — قوالب بدون كود وخطافات API لمكدسك.",
      ],
    },
    usecases: {
      title: "مصمم للعمل الحقيقي",
      bullets: ["تحليل وصياغة العقود", "أبحاث التقاضي وإعداد المذكرات", "حَوْكمة الشركات والسجلات", "تقارير الامتثال"],
    },
    trust: { title: "الأمان والامتثال", subtitle: "تشفير • SSO • صلاحيات • سجلات تدقيق" },
    ctaSection: { title: "جاهز للتجربة؟", subtitle: "جولة مخصصة لأسلوب عملك.", demo: "احجز عرضًا تجريبيًا", contact: "اتصل بنا" },
    footer: { privacy: "الخصوصية", terms: "الشروط", status: "الحالة", rights: "جميع الحقوق محفوظة." },
  }),
  pt: deepMerge(EN, {
    htmlLang: "pt",
    nav: { features: "Recursos", solutions: "Soluções", security: "Segurança", contact: "Contato" },
    hero: {
      badge: "Plataforma Legal com IA",
      h1a: "O futuro do trabalho jurídico",
      h1b: "entregue hoje",
      subtitle: "Uma plataforma segura alimentada por IA para escritórios modernos: pesquisa mais rápida, redação mais inteligente, colaboração sem esforço.",
      ctaDemo: "Agendar uma Demo",
      ctaContact: "Entre em Contato",
      links: { docs: "Documentação", community: "Comunidade" },
    },
    features: {
      ai: { title: "IA Jurídica", desc: "Pesquise, analise e redija com citações e fontes rastreáveis." },
      automation: { title: "Automação de Fluxo", desc: "Intake, tarefas e revisões que funcionam como um relógio." },
      collab: { title: "Colaboração em Equipe", desc: "Notas em tempo real, funções e compartilhamento com clientes e advogados." },
      security: { title: "Segurança de Nível Empresarial", desc: "Criptografia em repouso e em trânsito, SSO, acesso granular." },
      library: { title: "Biblioteca de Conhecimento", desc: "Organize precedentes, cláusulas e jurisprudência com busca semântica." },
      analytics: { title: "Analytics", desc: "KPIs de casos, tempo de resposta e insights de qualidade de relance." },
    },
    stripe: {
      title: "Por que as equipes nos escolhem",
      bullets: [
        "IA em que você pode confiar: citações, salvaguardas e humano no loop.",
        "Construído para velocidade: busca em menos de um segundo, UI limpa, fluxos de teclado reflexivos.",
        "Global por design: UI multilíngue, RTL e datas conscientes de localização.",
        "Pronto para conformidade: GDPR, consciência de AI-Act, governança baseada em funções.",
      ],
    },
    differentiators: {
      title: "O que nos torna diferentes",
      bullets: [
        "Qualidade sobre hype — raciocínio transparente e links de fontes.",
        "Segurança primeiro — nunca treinamos modelos com seus dados.",
        "UX nativa jurídica — casos, prazos, versões e trilha de auditoria.",
        "Adoção rápida — modelos sem código e hooks de API para sua stack.",
      ],
    },
    usecases: {
      title: "Construído para trabalho real",
      bullets: [
        "Análise e redação de contratos",
        "Pesquisa litigiosa e construção de memoriais",
        "Registros corporativos e fluxos de diretoria",
        "Relatórios de conformidade e atualizações de políticas",
      ],
    },
    trust: { title: "Segurança e Conformidade", subtitle: "Criptografia • SSO • RBAC • Trilha de Auditoria • Opções de Residência de Dados" },
    ctaSection: {
      title: "Pronto para ver em ação?",
      subtitle: "Adaptaremos um tour ao seu fluxo de trabalho.",
      demo: "Agendar uma Demo",
      contact: "Entre em Contato",
    },
    footer: { privacy: "Privacidade", terms: "Termos", status: "Status", rights: "Todos os direitos reservados." },
  }),
};


const useI18n = () => {
  const pickDefault = (): Lang => {
    const stored = localStorage.getItem("lang5") as Lang | null;
    if (stored && STRINGS[stored]) return stored;
    const nav = (navigator.language || "en").toLowerCase();
    if (nav.startsWith("fr")) return "fr";
    if (nav.startsWith("es")) return "es";
    if (nav.startsWith("ar")) return "ar";
    if (nav.startsWith("pt")) return "pt";
    return "en";
  };

  const [lang, setLang] = useState<Lang>(pickDefault);

  useEffect(() => {
    const pack = STRINGS[lang];
    document.documentElement.setAttribute("lang", pack.htmlLang);
    document.documentElement.setAttribute("dir", pack.dir);
    localStorage.setItem("lang5", lang);
  }, [lang]);

  // Listen for language changes from Header
  useEffect(() => {
    const handleLanguageChange = (event: CustomEvent) => {
      const newLang = event.detail.lang as Lang;
      if (newLang !== lang && STRINGS[newLang]) {
        setLang(newLang);
      }
    };

    window.addEventListener('languageChanged', handleLanguageChange as EventListener);
    return () => window.removeEventListener('languageChanged', handleLanguageChange as EventListener);
  }, [lang]);

  const t = STRINGS[lang];
  return { lang, setLang, t };
};



// --------------------------------------
// Landing Component
// --------------------------------------

const Landing: React.FC = () => {
  const { lang, setLang, t } = useI18n(); // <-- Fix: use the i18n hook
  const year = new Date().getFullYear();  // <-- Fix: define year for footer
  const navigate = useNavigate();

  const go = (to: string) => navigate(to);
  const handleDemo = () => go("/demo");
  const handleContact = () => go("/contact");

  return (
    <div className="min-h-screen relative overflow-hidden text-slate-800 dark:text-slate-100 bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      {/* Fixed Header */}
      <Header />
      
      {/* Skip link */}
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 bg-white text-slate-900 px-3 py-2 rounded">Skip to content</a>

      {/* Animated decorative blobs (respect reduced motion) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden motion-safe:animate-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 rounded-full blur-3xl opacity-20 dark:opacity-30 animate-blob" style={{ background: "#64499D" }} />
        <div className="absolute -bottom-40 -left-32 w-80 h-80 rounded-full blur-3xl opacity-10 dark:opacity-20 animate-blob animation-delay-2000" style={{ background: "#3E2D71" }} />
        <div className="absolute top-48 left-24 w-72 h-72 rounded-full blur-3xl opacity-10 dark:opacity-20 animate-blob animation-delay-4000" style={{ background: "#8B6FD1" }} />
      </div>

      {/* Hero */}
      <main id="main" className="relative z-10 pt-20">
        <section className="max-w-7xl mx-auto px-6 pt-14 pb-10 md:pt-22 md:pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-[#64499D]/10 text-[#4D3680] ring-1 ring-[#64499D]/20 dark:bg-[#64499D]/10 dark:text-[#4D3680] dark:ring-[#64499D]/20 animate-fade-in">
                <Award className="w-4 h-4" /> {t.hero.badge}
              </span>
              <h1 className="mt-5 text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] animate-slide-up">
                <span className="bg-gradient-to-r from-[#64499D] to-[#4D3680] dark:from-white dark:via-[#8B6FD1] dark:to-white bg-clip-text text-transparent">{t.hero.h1a}</span>
                <br />
                <span className="bg-gradient-to-r from-[#4D3680] to-[#3E2D71] dark:from-[#64499D] dark:to-[#4D3680] bg-clip-text text-transparent">{t.hero.h1b}</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed animate-fade-in-delay">
                {t.hero.subtitle}
              </p>
              <div className={`mt-10 flex flex-col sm:flex-row gap-4 ${t.dir === "rtl" ? "sm:flex-row-reverse" : ""} ${t.dir === "rtl" ? "lg:justify-end" : "lg:justify-start"} justify-center animate-slide-up-delay`}>
                <Button onClick={handleDemo} size="lg" className="px-7 py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-r from-[#64499D] to-[#4D3680] hover:from-[#4D3680] hover:to-[#3E2D71] dark:from-[#64499D] dark:to-[#4D3680] dark:hover:from-[#4D3680] dark:hover:to-[#3E2D71] text-white">
                  {t.hero.ctaDemo}
                  <ArrowRight className={`ml-2 h-5 w-5 ${t.dir === "rtl" ? "rotate-180" : ""}`} />
                </Button>
                <Button onClick={handleContact} variant="outline" size="lg" className="px-7 py-6 text-lg border-[#64499D]/30 text-[#64499D] hover:bg-[#64499D]/5 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 transition-all duration-300 hover:scale-105">
                  {t.hero.ctaContact}
                </Button>
              </div>
              <div className="mt-6 text-sm text-slate-500 dark:text-slate-400 flex items-center justify-center lg:justify-start gap-6 animate-fade-in-delay-2">
                <button onClick={() => go("/docs")} className="underline-offset-4 hover:underline transition-colors">{t.hero.links.docs}</button>
                <button onClick={() => go("/community")} className="underline-offset-4 hover:underline transition-colors">{t.hero.links.community}</button>
              </div>
            </div>

            {/* Right Column - Visual Content */}
            <div className="relative animate-fade-in-delay-3">
              <div className="relative">
                {/* Main Dashboard Mockup */}
                <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div className="ml-4 text-sm text-slate-600 dark:text-slate-400">JURE Dashboard</div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 bg-gradient-to-r from-[#64499D] to-[#4D3680] rounded w-3/4"></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-20 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700">
                        <FileText className="w-8 h-8 text-[#64499D]" />
                      </div>
                      <div className="h-20 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700">
                        <Scale className="w-8 h-8 text-[#4D3680]" />
                      </div>
                    </div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-[#8B6FD1] to-[#64499D] rounded-full flex items-center justify-center animate-float">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-[#4D3680] to-[#3E2D71] rounded-full flex items-center justify-center animate-float-delay">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="absolute top-1/2 -left-8 w-10 h-10 bg-gradient-to-br from-[#64499D] to-[#8B6FD1] rounded-full flex items-center justify-center animate-float-delay-2">
                  <Users className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Trust logos */}
          <div className="mt-14 opacity-60">
            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 items-center gap-8">
              {["/images/juria.svg", "/images/justia.png", "/images/riadamina.png", "/images/Jure logo.png"].map((src, i) => (
                <div key={i} className="h-16 grayscale hover:grayscale-0 transition-all duration-300 flex items-center justify-center">
                  <img 
                    src={src} 
                    alt="Partner logo" 
                    className="max-h-12 max-w-24 object-contain filter grayscale hover:grayscale-0 transition-all duration-300" 
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Features grid */}
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { Icon: Zap, title: t.features.ai.title, desc: t.features.ai.desc, bg: "#64499D", delay: "0" },
              { Icon: Laptop, title: t.features.automation.title, desc: t.features.automation.desc, bg: "#4D3680", delay: "100" },
              { Icon: Users, title: t.features.collab.title, desc: t.features.collab.desc, bg: "#3E2D71", delay: "200" },
              { Icon: Shield, title: t.features.security.title, desc: t.features.security.desc, bg: "#8B6FD1", delay: "300" },
              { Icon: BookOpen, title: t.features.library.title, desc: t.features.library.desc, bg: "#4D3680", delay: "400" },
              { Icon: Globe, title: t.features.analytics.title, desc: t.features.analytics.desc, bg: "#64499D", delay: "500" },
            ].map(({ Icon, title, desc, bg, delay }, idx) => (
              <div 
                key={idx} 
                className="group p-7 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/60 backdrop-blur-sm hover:shadow-xl dark:hover:shadow-slate-900/20 transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${delay}ms` }}
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-white group-hover:scale-110 transition-transform duration-300" style={{ background: bg }}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="absolute inset-0 w-12 h-12 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" style={{ background: bg }}></div>
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-[#64499D] dark:group-hover:text-[#8B6FD1] transition-colors">{title}</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#64499D] to-transparent rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stripe: Why teams choose us */}
        <section className="max-w-7xl mx-auto px-6 pb-12 md:pb-16">
          <div className="rounded-3xl p-8 md:p-10 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700">
            <div className="max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.stripe.title}</h2>
              <ul className="grid md:grid-cols-2 gap-3 text-slate-700 dark:text-purple-100">
                {t.stripe.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3"><Check className="w-5 h-5 mt-0.5 text-green-600 dark:text-green-300" /> <span>{b}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Differentiators */}
        <section className="max-w-7xl mx-auto px-6 pb-12 md:pb-16">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">{t.differentiators.title}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {t.differentiators.bullets.map((b, i) => (
              <Card key={i} className="bg-white/95 dark:bg-slate-900/70 backdrop-blur border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-slate-900/20 hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2"><Lock className="w-5 h-5 text-[#64499D] dark:text-[#64499D]" /> {b}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Use cases */}
        <section className="max-w-7xl mx-auto px-6 pb-12 md:pb-16">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">{t.usecases.title}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {t.usecases.bullets.map((b, i) => (
              <Card key={i} className="bg-white/95 dark:bg-slate-900/70 backdrop-blur border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-slate-900/20 hover:shadow-md transition-shadow">
                <CardHeader className="pb-2"><CardTitle className="text-lg font-semibold">{b}</CardTitle></CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{/* Room for 1–2 lines of explanatory copy if needed */}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Security & Compliance */}
        <section className="max-w-7xl mx-auto px-6 pb-16 md:pb-24">
          <div className="rounded-3xl p-10 md:p-12 text-white bg-gradient-to-r from-[#64499D] to-[#4D3680]">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">{t.trust.title}</h2>
              <p className="text-purple-100 text-lg">{t.trust.subtitle}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              {["Data never used to train external models", "Granular role‑based permissions", "Full audit trail & export"].map((txt, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold mb-1">{i === 0 ? "Zero" : i === 1 ? "RBAC" : "Audit"}</div>
                  <div className="text-purple-200">{txt}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="max-w-7xl mx-auto px-6 pb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-slate-600 dark:text-slate-300 text-lg">Trusted by leading law firms worldwide</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Managing Partner",
                company: "Johnson & Associates",
                content: "JURE has transformed how we handle complex litigation. The AI-powered research saves us hours every day.",
                rating: 5,
                avatar: "SJ"
              },
              {
                name: "Ahmed Al-Rashid",
                role: "Senior Counsel",
                company: "Al-Rashid Legal",
                content: "The multilingual support and RTL interface made it perfect for our international practice.",
                rating: 5,
                avatar: "AR"
              },
              {
                name: "Marie Dubois",
                role: "Partner",
                company: "Cabinet Dubois",
                content: "La sécurité et la conformité sont exceptionnelles. Parfait pour nos clients corporatifs.",
                rating: 5,
                avatar: "MD"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white/95 dark:bg-slate-900/70 backdrop-blur border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#64499D] to-[#4D3680] rounded-full flex items-center justify-center text-white font-semibold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{testimonial.name}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}, {testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-6 pb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Law Firms", icon: Building2 },
              { number: "50K+", label: "Documents Processed", icon: FileText },
              { number: "99.9%", label: "Uptime", icon: Clock },
              { number: "95%", label: "Time Saved", icon: TrendingUp }
            ].map((stat, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-[#64499D] to-[#4D3680] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">{stat.number}</div>
                <div className="text-slate-600 dark:text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="max-w-7xl mx-auto px-6 pb-24">
          <div className="rounded-3xl p-10 md:p-12 bg-white/95 dark:bg-slate-900/60 backdrop-blur border border-slate-200 dark:border-slate-700 shadow-lg dark:shadow-slate-900/20 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#64499D]/5 to-[#4D3680]/5"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold">{t.ctaSection.title}</h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300 text-lg">{t.ctaSection.subtitle}</p>
              <div className={`mt-8 flex flex-col sm:flex-row gap-4 justify-center ${t.dir === "rtl" ? "sm:flex-row-reverse" : ""}`}>
                <Button onClick={handleDemo} size="lg" className="px-8 py-6 text-lg font-medium bg-gradient-to-r from-[#64499D] to-[#4D3680] hover:from-[#4D3680] hover:to-[#3E2D71] dark:from-[#64499D] dark:to-[#4D3680] dark:hover:from-[#4D3680] dark:hover:to-[#3E2D71] text-white transition-all duration-300 hover:scale-105">{t.ctaSection.demo}</Button>
                <Button onClick={handleContact} variant="outline" size="lg" className="px-8 py-6 text-lg border-[#64499D]/30 text-[#64499D] hover:bg-[#64499D]/5 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 transition-all duration-300 hover:scale-105">{t.ctaSection.contact}</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-black text-white py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`flex flex-col md:flex-row justify-between items-center gap-6 ${t.dir === "rtl" ? "md:flex-row-reverse" : ""}`}>
            <div className="flex items-center gap-3">
              <img src="/images/Jure logo.png" alt="JURE" className="w-[120px] h-8 object-contain" loading="lazy" decoding="async" />
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-300">
              <button onClick={() => go("/privacy")} className="hover:text-white">{t.footer.privacy}</button>
              <button onClick={() => go("/terms")} className="hover:text-white">{t.footer.terms}</button>
              <button onClick={() => go("/status")} className="hover:text-white">{t.footer.status}</button>
            </div>
            <div className="text-slate-400 text-sm">© {year} JURE. {t.footer.rights}</div>
          </div>
        </div>
      </footer>

      {/* Scoped animation styles */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .animate-blob, .animation-delay-2000, .animation-delay-4000, 
          .animate-fade-in, .animate-slide-up, .animate-fade-in-delay,
          .animate-slide-up-delay, .animate-fade-in-delay-2, .animate-fade-in-delay-3,
          .animate-fade-in-up, .animate-float, .animate-float-delay, .animate-float-delay-2 { 
            animation: none !important; 
          }
        }
        
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(20px, -10px) scale(1.05); }
          66% { transform: translate(-10px, 10px) scale(0.98); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-blob { animation: blob 12s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        
        .animate-fade-in { animation: fadeIn 0.8s ease-out; }
        .animate-slide-up { animation: slideUp 0.8s ease-out; }
        .animate-fade-in-delay { animation: fadeIn 0.8s ease-out 0.2s both; }
        .animate-slide-up-delay { animation: slideUp 0.8s ease-out 0.4s both; }
        .animate-fade-in-delay-2 { animation: fadeIn 0.8s ease-out 0.6s both; }
        .animate-fade-in-delay-3 { animation: fadeIn 0.8s ease-out 0.8s both; }
        .animate-fade-in-up { animation: fadeInUp 0.6s ease-out both; }
        
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-float-delay { animation: float 3s ease-in-out infinite 1s; }
        .animate-float-delay-2 { animation: float 3s ease-in-out infinite 2s; }
      `}</style>
    </div>
  );
};

export default Landing;
