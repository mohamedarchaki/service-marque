"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { MARQUES_DATA } from "@/data/marques";

export default function MarquesSection() {
  const { items } = MARQUES_DATA;

  // On duplique la liste pour créer une boucle infinie sans coupure
  const marqueeItems = [...items, ...items];

  return (
    <section
      dir="rtl"
      className="section-padding bg-white/30 border-y border-border overflow-hidden"
    >
      {/* Header */}
      <div className="container-luxury">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="badge badge-accent border border-copper/20 mb-3 px-4 py-1.5 font-heading text-xs text-forest">
              ثقة عملائنا
            </span>
            <h2 className="heading-display text-3xl sm:text-4xl text-forest">
              علامات تجارية محمية بنجاح
            </h2>
          </div>

          <Link
            href="/marques"
            className="btn btn-outline group shrink-0 self-start sm:self-auto"
          >
            <span>عرض جميع العلامات</span>
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Infinite Auto-Scroll Marquee (Right to Left) */}
      <div className="relative w-full" dir="ltr">
        {/* Subtle Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-ivory to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-ivory to-transparent" />

        <div className="flex w-max gap-6 py-2 animate-marquee-rtl hover:[animation-play-state:paused]">
          {marqueeItems.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              dir="rtl"
              className="group relative w-[250px] sm:w-[280px] shrink-0 overflow-hidden rounded-[var(--radius-xl)] bg-white border border-border shadow-[var(--shadow-soft)] hover:border-copper/60 hover:shadow-[var(--shadow-card)] transition-all duration-300 flex flex-col"
            >
              {/* Large Logo Area */}
              <div className="relative aspect-[4/3.6] w-full bg-ivory/60 flex items-center justify-center p-8 overflow-hidden">
                {item.logoUrl ? (
                  <img
                    src={item.logoUrl}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span className="font-display text-4xl font-bold tracking-widest text-forest/80 group-hover:text-copper transition-colors">
                    {item.logoType}
                  </span>
                )}

                {/* External Link Pill */}
                <span className="absolute top-3.5 left-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 border border-border text-forest shadow-sm transition-all duration-300 group-hover:bg-forest group-hover:text-ivory group-hover:border-forest">
                  <ArrowUpLeft className="h-4 w-4" />
                </span>
              </div>

              {/* Minimal Name Footer */}
              <div className="border-t border-border/70 bg-white px-5 py-4 text-center">
                <h3 className="font-heading text-sm font-bold tracking-wide text-forest group-hover:text-copper transition-colors">
                  {item.name}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}