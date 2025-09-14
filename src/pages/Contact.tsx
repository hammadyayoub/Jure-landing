import React from "react";
import { Button } from "../components/ui/button";
import Header from "../components/Header";
import { useTranslations } from "../hooks/useTranslations";

const Contact: React.FC = () => {
  const { t } = useTranslations();
  const mail = () => (window.location.href = "mailto:contact@yourdomain.com");
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-slate-800 dark:text-slate-100">
      <Header />
      <main className="pt-20">
      <section className="max-w-xl mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t.contact.title}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          {t.contact.subtitle}
        </p>
        <form className="mt-8 space-y-4">
          <input className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/70 px-4 py-3" placeholder={t.contact.form.name} />
          <input className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/70 px-4 py-3" placeholder={t.contact.form.email} />
          <textarea rows={5} className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/70 px-4 py-3" placeholder={t.contact.form.message} />
          <div className="flex gap-3">
            <Button type="button" onClick={mail}>{t.contact.form.submit}</Button>
          </div>
        </form>
      </section>
      </main>
    </div>
  );
};
export default Contact;
