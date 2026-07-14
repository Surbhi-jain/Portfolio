"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import { achievements } from "@/data/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

function CounterCard({
  value,
  suffix,
  label,
  description,
  decimals = 0,
}: {
  value: number;
  suffix: string;
  label: string;
  description: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <GlassCard className="text-center">
        <div className="text-5xl font-bold text-gradient md:text-6xl">
          {inView ? (
            <CountUp
              end={value}
              duration={2.5}
              decimals={decimals}
              suffix={suffix}
              useEasing
            />
          ) : (
            `0${suffix}`
          )}
        </div>
        <h3 className="mt-3 text-lg font-semibold text-white">{label}</h3>
        <p className="mt-1 text-sm text-white/40">{description}</p>
      </GlassCard>
    </div>
  );
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative px-6 py-32 lg:py-40"
      aria-label="Achievements"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Impact"
          title="By the Numbers"
          description="Measurable outcomes from production systems and engineering initiatives."
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => (
            <CounterCard
              key={item.label}
              value={item.value}
              suffix={item.suffix}
              label={item.label}
              description={item.description}
              decimals={"decimals" in item ? Number(item.decimals) : 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
