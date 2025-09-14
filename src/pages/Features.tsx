import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import Header from "../components/Header";
import { Zap, Users, BookOpen, Shield, Globe, Laptop, ArrowRight, Play, CheckCircle } from "lucide-react";
import { useTranslations } from "../hooks/useTranslations";

const Features: React.FC = () => {
  const { t } = useTranslations();
  const icons = [Zap, Laptop, Users, Shield, BookOpen, Globe];
  const colors = ["#64499D", "#4D3680", "#3E2D71", "#8B6FD1", "#4D3680", "#64499D"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-slate-800 dark:text-slate-100">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-[#64499D] to-[#4D3680] dark:from-white dark:via-[#8B6FD1] dark:to-white bg-clip-text text-transparent">
                {t.features.title}
              </span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
              {t.features.subtitle}
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.features.items.map((item, i) => {
              const Icon = icons[i];
              const color = colors[i];
              return (
                <Card key={i} className="group bg-white/95 dark:bg-slate-900/70 backdrop-blur border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300" style={{ background: color }}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#64499D] dark:group-hover:text-[#8B6FD1] transition-colors" />
                    </div>
                    <CardTitle className="text-xl font-semibold mt-4 group-hover:text-[#64499D] dark:group-hover:text-[#8B6FD1] transition-colors">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">{item.desc}</p>
                    <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                      <span>Learn more</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Demo Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-slate-700">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">See JURE in Action</h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                  Watch how leading law firms use JURE to streamline their workflows, 
                  enhance collaboration, and deliver better results for their clients.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="inline-flex items-center px-6 py-3 bg-[#64499D] text-white rounded-lg hover:bg-[#4D3680] transition-colors">
                    <Play className="w-5 h-5 mr-2" />
                    Watch Demo
                  </button>
                  <button className="inline-flex items-center px-6 py-3 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-100 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <ArrowRight className="w-5 h-5 mr-2" />
                    Try Free Trial
                  </button>
                </div>
              </div>
              <div className="relative">
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div className="ml-4 text-sm text-slate-500 dark:text-slate-400">JURE Platform Demo</div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 bg-gradient-to-r from-[#64499D] to-[#4D3680] rounded w-3/4"></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-20 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                        <Zap className="w-8 h-8 text-[#64499D]" />
                      </div>
                      <div className="h-20 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                        <Shield className="w-8 h-8 text-[#4D3680]" />
                      </div>
                    </div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-[#8B6FD1] to-[#64499D] rounded-full flex items-center justify-center animate-pulse">
                  <Play className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Features;
