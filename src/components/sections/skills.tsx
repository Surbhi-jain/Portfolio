"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/profile";
import { SectionHeading } from "@/components/ui/section-heading";

export function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let animationId: number;
    let offset = 0;

    const animate = () => {
      offset += 0.2;
      container.style.transform = `translateY(${Math.sin(offset * 0.01) * 5}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section id="skills" className="relative overflow-hidden px-6 py-32 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="Technology Stack"
          description="The tools and platforms I use to build production-grade backend systems."
          align="center"
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0 0 30px rgba(245, 158, 11, 0.2)",
                }}
                className="group relative cursor-default"
                style={{
                  animationDelay: `${index * 0.3}s`,
                }}
              >
                <div className="rounded-full border border-white/10 bg-card/60 px-5 py-2.5 text-sm font-medium text-white/80 backdrop-blur-xl transition-all duration-300 group-hover:border-primary/40 group-hover:text-primary">
                  {skill}
                </div>
                <div className="absolute inset-0 -z-10 rounded-full bg-primary/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
