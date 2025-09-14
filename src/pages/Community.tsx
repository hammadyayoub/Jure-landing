import React from "react";
import Header from "../components/Header";
import { useTranslations } from "../hooks/useTranslations";

const Community: React.FC = () => {
  const { t } = useTranslations();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-slate-800 dark:text-slate-100">
      <Header />
      <main className="pt-20">
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t.community.title}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          {t.community.content}
        </p>
      </section>
      </main>
    </div>
  );
};
export default Community;
