"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award as AwardIcon, BookOpen } from "lucide-react";
import { education, certifications } from "@/data/education";
import { SectionHeading } from "@/components/ui/section-heading";

export function Education() {
  return (
    <section id="education" className="relative px-6 py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic Foundation"
          description="A strong computer-science grounding — including a full-time M.Tech from IIT Guwahati."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="glow-border group relative rounded-2xl border border-white/[0.06] bg-card/60 p-6 backdrop-blur-xl transition-colors duration-500 hover:border-primary/20 lg:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-bold text-white">
                        {edu.degree}
                        <span className="ml-2 text-base font-medium text-white/60">
                          {edu.field}
                        </span>
                      </h3>
                      {edu.score && (
                        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          {edu.score}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-primary">{edu.institution}</p>
                    <p className="mt-0.5 text-sm text-white/40">
                      {edu.duration}
                    </p>
                    {edu.note && (
                      <p className="mt-3 text-sm leading-relaxed text-white/50">
                        {edu.note}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl border border-white/[0.06] bg-card/60 p-6 backdrop-blur-xl lg:p-8"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                Certifications
              </h3>
            </div>
            <ul className="space-y-4">
              {certifications.map((cert) => (
                <li key={cert} className="flex gap-3 text-sm text-white/70">
                  <AwardIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="leading-relaxed">{cert}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
