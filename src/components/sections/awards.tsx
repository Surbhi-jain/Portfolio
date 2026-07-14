"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { awards } from "@/data/education";
import { SectionHeading } from "@/components/ui/section-heading";

export function Awards() {
  return (
    <section id="awards" className="relative overflow-hidden px-6 py-32 lg:py-40">
      <div
        className="pointer-events-none absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-secondary/5 blur-[150px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Recognition"
          title="Awards & Wins"
          description="Hackathon wins and recognition earned by shipping working prototypes under pressure."
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {awards.map((award, index) => (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="glow-border group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-card/60 p-7 backdrop-blur-xl transition-colors duration-500 hover:border-primary/20"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/5 blur-2xl transition-opacity duration-500 group-hover:bg-primary/10" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <Trophy className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-white">
                      {award.title}
                    </h3>
                    <span className="text-xs font-medium text-white/40">
                      {award.year}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-primary">{award.event}</p>
                  {award.highlight && (
                    <span className="mt-2 inline-block rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-white/60">
                      {award.highlight}
                    </span>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-white/50">
                    {award.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
