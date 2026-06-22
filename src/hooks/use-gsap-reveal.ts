"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type AnimationOptions = {
  y?: number;
  opacity?: number;
  blur?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
};

export function useGsapReveal<T extends HTMLElement>(
  options: AnimationOptions = {},
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      gsap.set(el, { opacity: 1, y: 0, filter: "blur(0px)" });
      return;
    }

    const {
      y = 60,
      opacity = 0,
      blur = 8,
      duration = 1,
      delay = 0,
      start = "top 85%",
    } = options;

    gsap.fromTo(
      el,
      { y, opacity, filter: `blur(${blur}px)` },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: "play none none reverse",
        },
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [options]);

  return ref;
}

export function useGsapStaggerReveal<T extends HTMLElement>(
  childSelector: string,
  options: AnimationOptions = {},
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const children = el.querySelectorAll(childSelector);
    if (reducedMotion) {
      gsap.set(children, { opacity: 1, y: 0 });
      return;
    }

    const { y = 40, stagger = 0.1, duration = 0.8, start = "top 85%" } = options;

    gsap.fromTo(
      children,
      { y, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: "play none none reverse",
        },
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [childSelector, options]);

  return ref;
}
