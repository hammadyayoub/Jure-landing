import React from "react";
import Header from "../components/Header";
import { useTranslations } from "../hooks/useTranslations";

const Security: React.FC = () => {
  const { t } = useTranslations();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-slate-800 dark:text-slate-100">
      <Header />
      <main className="pt-20">
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t.security.title}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          {t.security.subtitle}
        </p>

        <div className="mt-10 space-y-6">
          {t.security.items.map(({ title, desc }, i) => (
            <div key={i} className="rounded-2xl p-6 bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-semibold mb-2">{title}</h2>
              <p className="text-slate-600 dark:text-slate-300">{desc}</p>
            </div>
          ))}
        </div>
      </section>
      </main>
    </div>
  );
};
export default Security;
