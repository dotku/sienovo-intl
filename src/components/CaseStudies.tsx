"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";

interface CaseStudy {
  tab: string;
  industry: string;
  title: string;
  requirements: string[];
  solution: string;
  result: string;
}

// Custom-engineering projects (text only: client hardware is not ours to show).
export default function CaseStudies() {
  const [active, setActive] = useState(0);
  const { dict } = useI18n();
  const t = dict.caseStudies;
  const items: CaseStudy[] = t.items;
  const current = items[active];

  return (
    <section id="cases" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-8" role="tablist">
            {items.map((c, index) => (
              <button
                key={c.tab}
                role="tab"
                aria-selected={active === index}
                onClick={() => setActive(index)}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  active === index
                    ? "bg-accent text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {c.tab}
              </button>
            ))}
          </div>
          <article className="rounded-xl border border-gray-200 overflow-hidden">
            <header className="bg-gray-900 text-white px-6 py-5 sm:px-8">
              <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                {current.industry}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold">{current.title}</h3>
            </header>
            <div className="grid md:grid-cols-2">
              <div className="p-6 sm:p-8 md:border-r border-gray-200">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">{t.requirementLabel}</h4>
                <ul className="space-y-2 text-sm text-gray-600 leading-relaxed">
                  {current.requirements.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className="text-accent shrink-0" aria-hidden>▪</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 sm:p-8 border-t md:border-t-0 border-gray-200">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">{t.solutionLabel}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{current.solution}</p>
                <h4 className="text-sm font-semibold text-gray-900 mt-6 mb-3">{t.resultLabel}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{current.result}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
