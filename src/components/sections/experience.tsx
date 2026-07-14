"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, ChevronDown } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  const sectionRef = useGsapReveal<HTMLElement>();
  const [expandedId, setExpandedId] = useState<string | null>(
    experiences[0]?.id ?? null,
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative px-6 py-32 lg:py-40"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Experience"
          title="Career Timeline"
          description="Building resilient distributed systems for enterprise cloud platforms."
        />

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute top-0 left-6 h-full w-px bg-gradient-to-b from-primary/50 via-white/10 to-transparent md:left-8"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {experiences.map((exp, index) => {
              const isExpanded = expandedId === exp.id;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative pl-16 md:pl-20"
                  onMouseEnter={() => setExpandedId(exp.id)}
                >
                  {/* Timeline dot */}
                  <div
                    className={cn(
                      "absolute left-4 flex h-5 w-5 items-center justify-center rounded-full border-2 md:left-6",
                      isExpanded
                        ? "border-primary bg-primary/20 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                        : "border-white/20 bg-card",
                    )}
                  >
                    <Briefcase
                      className={cn(
                        "h-2.5 w-2.5",
                        isExpanded ? "text-primary" : "text-white/40",
                      )}
                    />
                  </div>

                  <div
                    className={cn(
                      "glow-border cursor-pointer rounded-2xl border bg-card/60 p-6 backdrop-blur-xl transition-all duration-500",
                      isExpanded
                        ? "border-primary/20 shadow-[0_8px_40px_rgba(245,158,11,0.08)]"
                        : "border-white/[0.06]",
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-primary">{exp.company}</p>
                        {exp.subtitle && (
                          <p className="mt-0.5 text-sm text-white/60">
                            {exp.subtitle}
                          </p>
                        )}
                        {exp.location && (
                          <p className="mt-0.5 text-sm text-white/40">
                            {exp.location}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="whitespace-nowrap text-sm text-white/50">
                          {exp.duration}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-white/30 transition-transform duration-300",
                            isExpanded && "rotate-180",
                          )}
                        />
                      </div>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <Badge key={tech} variant="outline">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                          <ul className="mt-4 space-y-3">
                            {exp.achievements.map((achievement) => (
                              <li
                                key={achievement}
                                className="flex gap-3 text-sm leading-relaxed text-white/60"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
