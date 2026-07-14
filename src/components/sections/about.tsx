"use client";

import {
  Clock,
  Coffee,
  Zap,
  Database,
  Shield,
  Cloud,
  Layers,
  Network,
} from "lucide-react";
import { aboutCards } from "@/data/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { useGsapStaggerReveal } from "@/hooks/use-gsap-reveal";

const iconMap = {
  clock: Clock,
  coffee: Coffee,
  zap: Zap,
  database: Database,
  shield: Shield,
  cloud: Cloud,
  layers: Layers,
  network: Network,
} as const;

export function About() {
  const gridRef = useGsapStaggerReveal<HTMLDivElement>("[data-about-card]");

  return (
    <section id="about" className="relative px-6 py-32 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="Engineering at Scale"
          description="From circuit breakers to multi-tenant cloud platforms — I build backend systems that stay fast when everything else fails."
        />

        <div
          ref={gridRef}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {aboutCards.map((card) => {
            const Icon = iconMap[card.icon as keyof typeof iconMap] ?? Layers;
            return (
              <div key={card.title} data-about-card>
                <GlassCard className="group h-full">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                    {card.description}
                  </p>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
