"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n/context";

const STAGE_IMAGES = [
  "/images/home/engineering.jpg",
  "/images/home/prototyping.jpg",
  "/images/home/manufacturing.jpg",
];

export default function Hero() {
  const { dict } = useI18n();
  const t = dict.hero;
  const stats: { value: string; unit: string; label: string }[] = t.stats;
  const stages: { name: string; description: string; alt: string }[] = t.stages;

  return (
    <section className="bg-gray-900 text-white">
      {/* Full-bleed photo with the offer on top */}
      <div className="relative">
        <Image
          src="/images/home/hero.jpg"
          alt={t.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/75 to-gray-900/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-2xl">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              {t.tagline}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {t.title}
            </h1>
            <p
              className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: t.description }}
            />
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="bg-accent hover:bg-red-700 text-white px-8 py-3 rounded font-medium text-center transition-colors"
              >
                {t.primaryCta}
              </a>
              <a
                href="#features"
                className="border border-gray-300 hover:border-white hover:bg-white/10 text-white px-8 py-3 rounded font-medium text-center transition-colors"
              >
                {t.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Engineering → Prototyping → Manufacturing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ol className="grid sm:grid-cols-3 gap-6">
          {stages.map((s, i) => (
            <li key={s.name}>
              <div className="relative aspect-[3/2] rounded-xl overflow-hidden bg-gray-800">
                <Image
                  src={STAGE_IMAGES[i]}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h2 className="mt-4 text-lg font-semibold">
                <span className="text-accent mr-2">{String(i + 1).padStart(2, "0")}</span>
                {s.name}
              </h2>
              <p className="mt-1 text-sm text-gray-400 leading-relaxed">{s.description}</p>
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-10 border-t border-gray-700">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-white whitespace-nowrap">
                {stat.value}
                <span className="text-accent text-lg ml-1">{stat.unit}</span>
              </p>
              <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
