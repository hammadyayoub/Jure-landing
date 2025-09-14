import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import Header from "../components/Header";
import { useTranslations } from "../hooks/useTranslations";

const Solutions: React.FC = () => {
  const { t } = useTranslations();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-slate-800 dark:text-slate-100">
      <Header />
      <main className="pt-20">
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t.solutions.title}</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300 text-lg">
          {t.solutions.subtitle}
        </p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.solutions.items.map(({ title, desc }, i) => (
            <Card key={i} className="bg-white/90 dark:bg-slate-900/70 border-slate-200 dark:border-slate-700">
              <CardHeader className="pb-2"><CardTitle className="text-lg font-semibold">{title}</CardTitle></CardHeader>
              <CardContent><p className="text-slate-600 dark:text-slate-300">{desc}</p></CardContent>
            </Card>
          ))}
        </div>
      </section>
      </main>
    </div>
  );
};

export default Solutions;
