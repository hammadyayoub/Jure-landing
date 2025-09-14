import React from "react";
import { Button } from "../components/ui/button";
import Header from "../components/Header";
import { useTranslations } from "../hooks/useTranslations";

const Demo: React.FC = () => {
  const { t } = useTranslations();
  const schedule = () => (window.location.href = "https://cal.com/your-team/demo");
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-slate-800 dark:text-slate-100">
      <Header />
      <main className="pt-20">
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t.demo.title}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          {t.demo.subtitle}
        </p>
        <Button className="mt-8" onClick={schedule}>{t.demo.button}</Button>
      </section>
      </main>
    </div>
  );
};
export default Demo;
