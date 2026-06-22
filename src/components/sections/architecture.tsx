"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Monitor,
  Shield,
  Boxes,
  Zap,
  Database,
  HardDrive,
  Activity,
  ArrowDown,
} from "lucide-react";
import { architectureNodes } from "@/data/architecture";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  monitor: Monitor,
  shield: Shield,
  boxes: Boxes,
  zap: Zap,
  database: Database,
  "hard-drive": HardDrive,
  activity: Activity,
} as const;

export function Architecture() {
  const sectionRef = useRef<HTMLElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const flow = flowRef.current;
    if (!section || !flow) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const nodes = flow.querySelectorAll("[data-arch-node]");
    const arrows = flow.querySelectorAll("[data-arch-arrow]");
    const pulse = flow.querySelector("[data-flow-pulse]");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 60%",
        end: "bottom 40%",
        scrub: 1,
      },
    });

    nodes.forEach((node, i) => {
      tl.fromTo(
        node,
        { opacity: 0.3, scale: 0.95, filter: "blur(4px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.3,
        },
        i * 0.15,
      );
    });

    arrows.forEach((arrow, i) => {
      tl.fromTo(
        arrow,
        { opacity: 0, scaleY: 0 },
        { opacity: 1, scaleY: 1, duration: 0.2 },
        i * 0.15 + 0.1,
      );
    });

    if (pulse) {
      gsap.to(pulse, {
        y: "+=100%",
        duration: 2,
        repeat: -1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
          toggleActions: "play pause resume pause",
        },
      });
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-32 lg:py-40"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Architecture"
          title="Request Flow"
          description="How a request travels through a production-grade distributed system — from client to monitoring."
          align="center"
        />

        <div ref={flowRef} className="relative mx-auto max-w-md">
          {/* Animated flow pulse */}
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-full w-1 -translate-x-1/2 overflow-hidden"
            aria-hidden="true"
          >
            <div
              data-flow-pulse
              className="h-8 w-full rounded-full bg-gradient-to-b from-transparent via-primary to-transparent opacity-60"
            />
          </div>

          <div className="flex flex-col items-center gap-2">
            {architectureNodes.map((node, index) => {
              const Icon =
                iconMap[node.icon as keyof typeof iconMap] ?? Boxes;
              const isActive = index <= 2;

              return (
                <div key={node.id} className="flex w-full flex-col items-center">
                  <div
                    data-arch-node
                    className={cn(
                      "relative w-full rounded-2xl border bg-card/80 p-5 backdrop-blur-xl transition-all duration-500",
                      isActive
                        ? "border-primary/30 shadow-[0_0_30px_rgba(245,158,11,0.1)]"
                        : "border-white/[0.08]",
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-xl",
                          isActive
                            ? "bg-primary/15 text-primary"
                            : "bg-white/5 text-white/50",
                        )}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {node.label}
                        </h3>
                        <p className="text-sm text-white/50">
                          {node.description}
                        </p>
                      </div>
                    </div>

                    {/* Active indicator pulse */}
                    {isActive && (
                      <div className="absolute -right-1 -top-1 h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40" />
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
                      </div>
                    )}
                  </div>

                  {index < architectureNodes.length - 1 && (
                    <div
                      data-arch-arrow
                      className="flex flex-col items-center py-2 text-white/20"
                    >
                      <div className="h-6 w-px bg-gradient-to-b from-primary/50 to-white/10" />
                      <ArrowDown className="h-4 w-4 text-primary/50" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
