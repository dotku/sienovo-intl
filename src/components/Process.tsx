"use client";

import { useI18n } from "@/lib/i18n/context";

// How a custom project runs, followed by the technology we work with.
export default function Process() {
  const { dict } = useI18n();
  const t = dict.process;
  const p = dict.platforms;

  return (
    <section id="process" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.steps.map((step: { title: string; description: string }, i: number) => (
            <li key={step.title} className="bg-white rounded-lg border border-gray-200 p-6">
              <p className="text-accent text-sm font-bold mb-2">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mt-20 mb-10">{p.title}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {p.groups.map((g: { name: string; items: string[] }) => (
            <div key={g.name} className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-3">{g.name}</h3>
              <ul className="space-y-2 text-sm text-gray-600 leading-relaxed">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
