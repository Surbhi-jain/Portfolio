"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Boxes,
  Server,
  Database,
  Network,
  Cloud,
  TestTube,
} from "lucide-react";
import { skillGroups } from "@/data/profile";
import { SectionHeading } from "@/components/ui/section-heading";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Languages: Code2,
  Frameworks: Boxes,
  Backend: Server,
  Databases: Database,
  "Distributed Systems": Network,
  "Cloud & DevOps": Cloud,
  "Testing & Observability": TestTube,
};

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-32 lg:py-40">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[150px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Technology Stack"
          description="The languages, frameworks, and platforms I use to build production-grade backend systems."
          align="center"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = categoryIcons[group.category] ?? Boxes;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glow-border group rounded-2xl border border-white/[0.06] bg-card/60 p-6 backdrop-blur-xl transition-colors duration-500 hover:border-primary/20"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/70 transition-colors duration-300 group-hover:border-primary/25 group-hover:text-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
