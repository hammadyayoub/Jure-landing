import { useState, useEffect } from "react";

type Lang = "en" | "fr" | "ar" | "es" | "pt";

// Page-specific translations
type PageTranslations = {
  features: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; desc: string }>;
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
    };
  };
  demo: {
    title: string;
    subtitle: string;
    button: string;
  };
  solutions: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; desc: string }>;
  };
  security: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; desc: string }>;
  };
  docs: {
    title: string;
    subtitle: string;
    content: string;
  };
  community: {
    title: string;
    subtitle: string;
    content: string;
  };
  privacy: {
    title: string;
    content: string;
  };
  terms: {
    title: string;
    content: string;
  };
  status: {
    title: string;
    content: string;
  };
};

const TRANSLATIONS: Record<Lang, PageTranslations> = {
  en: {
    features: {
      title: "Features",
      subtitle: "A fast, secure, and collaborative platform for modern legal teams.",
      items: [
        { title: "Legal AI", desc: "Search, analyze, and draft with citations." },
        { title: "Automation", desc: "Intake, tasks, and reviews that run on rails." },
        { title: "Collaboration", desc: "Real-time notes, roles, and sharing." },
        { title: "Security", desc: "Encryption, SSO, granular permissions." },
        { title: "Knowledge Library", desc: "Precedents, clauses, jurisprudence." },
        { title: "Analytics", desc: "KPIs, cycle time, and quality insights." },
      ],
    },
    contact: {
      title: "Contact Us",
      subtitle: "Tell us about your team and workflow—We'll get back quickly.",
      form: {
        name: "Your name",
        email: "Work email",
        message: "How can we help?",
        submit: "Email us",
      },
    },
    demo: {
      title: "Schedule a Demo",
      subtitle: "A tailored walkthrough for your workflows.",
      button: "Open Calendar",
    },
    solutions: {
      title: "Solutions",
      subtitle: "Tailored solutions for different legal practice areas.",
      items: [
        { title: "Corporate Law", desc: "Streamline corporate governance and compliance." },
        { title: "Litigation", desc: "Manage cases, deadlines, and evidence efficiently." },
        { title: "Real Estate", desc: "Handle transactions and property management." },
        { title: "Intellectual Property", desc: "Protect and manage IP portfolios." },
      ],
    },
    security: {
      title: "Security & Compliance",
      subtitle: "Enterprise-grade security built for legal professionals.",
      items: [
        { title: "Data Encryption", desc: "End-to-end encryption for all data." },
        { title: "Access Control", desc: "Role-based permissions and SSO." },
        { title: "Audit Trail", desc: "Complete activity logging and compliance." },
        { title: "Data Residency", desc: "Choose where your data is stored." },
      ],
    },
    docs: {
      title: "Documentation",
      subtitle: "Learn how to get the most out of JURE.",
      content: "Comprehensive guides, API documentation, and best practices for legal teams.",
    },
    community: {
      title: "Community",
      subtitle: "Connect with other legal professionals using JURE.",
      content: "Join our community forum, share templates, and get support from peers.",
    },
    privacy: {
      title: "Privacy Policy",
      content: "We respect your privacy and are committed to protecting your personal information.",
    },
    terms: {
      title: "Terms of Service",
      content: "Please read these terms carefully before using our service.",
    },
    status: {
      title: "System Status",
      content: "Current system status and uptime information.",
    },
  },
  fr: {
    features: {
      title: "Fonctionnalités",
      subtitle: "Une plateforme rapide, sécurisée et collaborative pour les équipes juridiques modernes.",
      items: [
        { title: "IA Juridique", desc: "Recherche, analyse et rédaction avec citations." },
        { title: "Automatisation", desc: "Intake, tâches et validations automatisées." },
        { title: "Collaboration", desc: "Notes en temps réel, rôles et partage." },
        { title: "Sécurité", desc: "Chiffrement, SSO, permissions granulaires." },
        { title: "Bibliothèque", desc: "Précédents, clauses, jurisprudence." },
        { title: "Analytiques", desc: "KPIs, temps de cycle et insights qualité." },
      ],
    },
    contact: {
      title: "Nous Contacter",
      subtitle: "Parlez-nous de votre équipe et flux de travail—Nous répondrons rapidement.",
      form: {
        name: "Votre nom",
        email: "Email professionnel",
        message: "Comment pouvons-nous vous aider?",
        submit: "Nous écrire",
      },
    },
    demo: {
      title: "Planifier une Démo",
      subtitle: "Une présentation adaptée à vos flux de travail.",
      button: "Ouvrir le Calendrier",
    },
    solutions: {
      title: "Solutions",
      subtitle: "Solutions adaptées aux différents domaines du droit.",
      items: [
        { title: "Droit des Sociétés", desc: "Rationalisez la gouvernance et la conformité." },
        { title: "Contentieux", desc: "Gérez les dossiers, délais et preuves efficacement." },
        { title: "Immobilier", desc: "Gérez les transactions et la gestion de biens." },
        { title: "Propriété Intellectuelle", desc: "Protégez et gérez les portefeuilles de PI." },
      ],
    },
    security: {
      title: "Sécurité & Conformité",
      subtitle: "Sécurité de niveau entreprise conçue pour les professionnels du droit.",
      items: [
        { title: "Chiffrement des Données", desc: "Chiffrement de bout en bout pour toutes les données." },
        { title: "Contrôle d'Accès", desc: "Permissions basées sur les rôles et SSO." },
        { title: "Piste d'Audit", desc: "Journalisation complète et conformité." },
        { title: "Résidence des Données", desc: "Choisissez où vos données sont stockées." },
      ],
    },
    docs: {
      title: "Documentation",
      subtitle: "Apprenez à tirer le meilleur parti de JURE.",
      content: "Guides complets, documentation API et meilleures pratiques pour les équipes juridiques.",
    },
    community: {
      title: "Communauté",
      subtitle: "Connectez-vous avec d'autres professionnels du droit utilisant JURE.",
      content: "Rejoignez notre forum communautaire, partagez des modèles et obtenez le soutien de vos pairs.",
    },
    privacy: {
      title: "Politique de Confidentialité",
      content: "Nous respectons votre vie privée et nous nous engageons à protéger vos informations personnelles.",
    },
    terms: {
      title: "Conditions d'Utilisation",
      content: "Veuillez lire attentivement ces conditions avant d'utiliser notre service.",
    },
    status: {
      title: "État du Système",
      content: "État actuel du système et informations de disponibilité.",
    },
  },
  es: {
    features: {
      title: "Funciones",
      subtitle: "Una plataforma rápida, segura y colaborativa para equipos legales modernos.",
      items: [
        { title: "IA Legal", desc: "Busca, analiza y redacta con citas." },
        { title: "Automatización", desc: "Intake, tareas y revisiones automatizadas." },
        { title: "Colaboración", desc: "Notas en tiempo real, roles y compartir." },
        { title: "Seguridad", desc: "Cifrado, SSO, permisos granulares." },
        { title: "Biblioteca", desc: "Precedentes, cláusulas, jurisprudencia." },
        { title: "Analíticas", desc: "KPIs, tiempo de ciclo e insights de calidad." },
      ],
    },
    contact: {
      title: "Contáctanos",
      subtitle: "Cuéntanos sobre tu equipo y flujo de trabajo—Te responderemos rápidamente.",
      form: {
        name: "Tu nombre",
        email: "Email de trabajo",
        message: "¿Cómo podemos ayudarte?",
        submit: "Enviar email",
      },
    },
    demo: {
      title: "Programar una Demo",
      subtitle: "Una presentación adaptada a tus flujos de trabajo.",
      button: "Abrir Calendario",
    },
    solutions: {
      title: "Soluciones",
      subtitle: "Soluciones adaptadas a diferentes áreas de práctica legal.",
      items: [
        { title: "Derecho Corporativo", desc: "Optimiza la gobernanza y cumplimiento corporativo." },
        { title: "Litigios", desc: "Gestiona casos, plazos y evidencia eficientemente." },
        { title: "Bienes Raíces", desc: "Maneja transacciones y gestión de propiedades." },
        { title: "Propiedad Intelectual", desc: "Protege y gestiona portafolios de PI." },
      ],
    },
    security: {
      title: "Seguridad y Cumplimiento",
      subtitle: "Seguridad de nivel empresarial diseñada para profesionales legales.",
      items: [
        { title: "Cifrado de Datos", desc: "Cifrado de extremo a extremo para todos los datos." },
        { title: "Control de Acceso", desc: "Permisos basados en roles y SSO." },
        { title: "Rastro de Auditoría", desc: "Registro completo de actividades y cumplimiento." },
        { title: "Residencia de Datos", desc: "Elige dónde se almacenan tus datos." },
      ],
    },
    docs: {
      title: "Documentación",
      subtitle: "Aprende cómo aprovechar al máximo JURE.",
      content: "Guías completas, documentación de API y mejores prácticas para equipos legales.",
    },
    community: {
      title: "Comunidad",
      subtitle: "Conéctate con otros profesionales legales que usan JURE.",
      content: "Únete a nuestro foro comunitario, comparte plantillas y obtén apoyo de tus pares.",
    },
    privacy: {
      title: "Política de Privacidad",
      content: "Respetamos tu privacidad y nos comprometemos a proteger tu información personal.",
    },
    terms: {
      title: "Términos de Servicio",
      content: "Por favor lee estos términos cuidadosamente antes de usar nuestro servicio.",
    },
    status: {
      title: "Estado del Sistema",
      content: "Estado actual del sistema e información de tiempo de actividad.",
    },
  },
  ar: {
    features: {
      title: "الميزات",
      subtitle: "منصة سريعة وآمنة وتعاونية للفرق القانونية الحديثة.",
      items: [
        { title: "الذكاء الاصطناعي القانوني", desc: "البحث والتحليل والصياغة مع الاستشهادات." },
        { title: "الأتمتة", desc: "الاستقبال والمهام والمراجعات المؤتمتة." },
        { title: "التعاون", desc: "ملاحظات في الوقت الفعلي والأدوار والمشاركة." },
        { title: "الأمان", desc: "التشفير وSSO والصلاحيات الدقيقة." },
        { title: "المكتبة", desc: "السوابق والبنود والسوابق القضائية." },
        { title: "التحليلات", desc: "مؤشرات الأداء الرئيسية ووقت الدورة ورؤى الجودة." },
      ],
    },
    contact: {
      title: "اتصل بنا",
      subtitle: "أخبرنا عن فريقك وسير العمل—سنجيب بسرعة.",
      form: {
        name: "اسمك",
        email: "البريد الإلكتروني للعمل",
        message: "كيف يمكننا مساعدتك؟",
        submit: "راسلنا",
      },
    },
    demo: {
      title: "احجز عرضًا تجريبيًا",
      subtitle: "جولة مخصصة لسير عملك.",
      button: "فتح التقويم",
    },
    solutions: {
      title: "الحلول",
      subtitle: "حلول مخصصة لمجالات الممارسة القانونية المختلفة.",
      items: [
        { title: "القانون التجاري", desc: "تبسيط الحوكمة والامتثال للشركات." },
        { title: "التقاضي", desc: "إدارة القضايا والمواعيد النهائية والأدلة بكفاءة." },
        { title: "العقارات", desc: "التعامل مع المعاملات وإدارة الممتلكات." },
        { title: "الملكية الفكرية", desc: "حماية وإدارة محافظ الملكية الفكرية." },
      ],
    },
    security: {
      title: "الأمان والامتثال",
      subtitle: "أمان على مستوى المؤسسات مصمم للمهنيين القانونيين.",
      items: [
        { title: "تشفير البيانات", desc: "تشفير من طرف إلى طرف لجميع البيانات." },
        { title: "التحكم في الوصول", desc: "صلاحيات قائمة على الأدوار وSSO." },
        { title: "مسار التدقيق", desc: "تسجيل كامل للأنشطة والامتثال." },
        { title: "إقامة البيانات", desc: "اختر مكان تخزين بياناتك." },
      ],
    },
    docs: {
      title: "التوثيق",
      subtitle: "تعلم كيفية الاستفادة القصوى من JURE.",
      content: "أدلة شاملة وتوثيق API وأفضل الممارسات للفرق القانونية.",
    },
    community: {
      title: "المجتمع",
      subtitle: "تواصل مع المهنيين القانونيين الآخرين الذين يستخدمون JURE.",
      content: "انضم إلى منتدى مجتمعنا وشارك القوالب واحصل على الدعم من أقرانك.",
    },
    privacy: {
      title: "سياسة الخصوصية",
      content: "نحترم خصوصيتك وملتزمون بحماية معلوماتك الشخصية.",
    },
    terms: {
      title: "شروط الخدمة",
      content: "يرجى قراءة هذه الشروط بعناية قبل استخدام خدمتنا.",
    },
    status: {
      title: "حالة النظام",
      content: "حالة النظام الحالية ومعلومات وقت التشغيل.",
    },
  },
  pt: {
    features: {
      title: "Recursos",
      subtitle: "Uma plataforma rápida, segura e colaborativa para equipes jurídicas modernas.",
      items: [
        { title: "IA Jurídica", desc: "Pesquise, analise e redija com citações." },
        { title: "Automação", desc: "Intake, tarefas e revisões automatizadas." },
        { title: "Colaboração", desc: "Notas em tempo real, funções e compartilhamento." },
        { title: "Segurança", desc: "Criptografia, SSO, permissões granulares." },
        { title: "Biblioteca", desc: "Precedentes, cláusulas, jurisprudência." },
        { title: "Analytics", desc: "KPIs, tempo de ciclo e insights de qualidade." },
      ],
    },
    contact: {
      title: "Entre em Contato",
      subtitle: "Conte-nos sobre sua equipe e fluxo de trabalho—Responderemos rapidamente.",
      form: {
        name: "Seu nome",
        email: "Email de trabalho",
        message: "Como podemos ajudar?",
        submit: "Enviar email",
      },
    },
    demo: {
      title: "Agendar uma Demo",
      subtitle: "Uma apresentação adaptada aos seus fluxos de trabalho.",
      button: "Abrir Calendário",
    },
    solutions: {
      title: "Soluções",
      subtitle: "Soluções adaptadas a diferentes áreas de prática jurídica.",
      items: [
        { title: "Direito Corporativo", desc: "Simplifique a governança e conformidade corporativa." },
        { title: "Litígios", desc: "Gerencie casos, prazos e evidências eficientemente." },
        { title: "Imóveis", desc: "Lide com transações e gestão de propriedades." },
        { title: "Propriedade Intelectual", desc: "Proteja e gerencie portfólios de PI." },
      ],
    },
    security: {
      title: "Segurança e Conformidade",
      subtitle: "Segurança de nível empresarial projetada para profissionais jurídicos.",
      items: [
        { title: "Criptografia de Dados", desc: "Criptografia de ponta a ponta para todos os dados." },
        { title: "Controle de Acesso", desc: "Permissões baseadas em funções e SSO." },
        { title: "Trilha de Auditoria", desc: "Registro completo de atividades e conformidade." },
        { title: "Residência de Dados", desc: "Escolha onde seus dados são armazenados." },
      ],
    },
    docs: {
      title: "Documentação",
      subtitle: "Aprenda como aproveitar ao máximo o JURE.",
      content: "Guias abrangentes, documentação de API e melhores práticas para equipes jurídicas.",
    },
    community: {
      title: "Comunidade",
      subtitle: "Conecte-se com outros profissionais jurídicos usando JURE.",
      content: "Junte-se ao nosso fórum comunitário, compartilhe modelos e obtenha suporte de seus pares.",
    },
    privacy: {
      title: "Política de Privacidade",
      content: "Respeitamos sua privacidade e nos comprometemos a proteger suas informações pessoais.",
    },
    terms: {
      title: "Termos de Serviço",
      content: "Por favor, leia estes termos cuidadosamente antes de usar nosso serviço.",
    },
    status: {
      title: "Status do Sistema",
      content: "Status atual do sistema e informações de tempo de atividade.",
    },
  },
};

export const useTranslations = () => {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = localStorage.getItem("lang5") as Lang | null;
    if (stored && TRANSLATIONS[stored]) return stored;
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

  // Listen for language changes from Header
  useEffect(() => {
    const handleLanguageChange = (event: CustomEvent) => {
      const newLang = event.detail.lang as Lang;
      if (newLang !== lang && TRANSLATIONS[newLang]) {
        setLang(newLang);
      }
    };

    window.addEventListener('languageChanged', handleLanguageChange as EventListener);
    return () => window.removeEventListener('languageChanged', handleLanguageChange as EventListener);
  }, [lang]);

  const t = TRANSLATIONS[lang];
  return { lang, setLang, t };
};
