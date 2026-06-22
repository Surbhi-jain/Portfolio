"use client";

import { motion } from "framer-motion";
import { Mail, FileText } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SITE } from "@/lib/constants";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { FloatingGradients } from "@/components/effects/floating-gradients";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-32 lg:py-40"
    >
      <FloatingGradients />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-medium tracking-[0.2em] text-primary uppercase"
        >
          Contact
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl"
        >
          Let&apos;s Build Something{" "}
          <span className="text-gradient">Amazing</span> Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-lg text-white/50"
        >
          Open to senior backend engineering roles. Let&apos;s discuss how I can
          help your team build resilient, scalable systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton asChild variant="default" size="lg">
            <a href={`mailto:${SITE.email}`}>
              <Mail className="h-4 w-4" />
              Email
            </a>
          </MagneticButton>
          <MagneticButton asChild variant="outline" size="lg">
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </MagneticButton>
          <MagneticButton asChild variant="outline" size="lg">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </MagneticButton>
          <MagneticButton asChild variant="glass" size="lg">
            <a href={SITE.resume} target="_blank" rel="noopener noreferrer">
              <FileText className="h-4 w-4" />
              Resume
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      <footer className="relative z-10 mx-auto mt-32 max-w-7xl border-t border-white/[0.06] pt-8 text-center">
        <p className="text-sm text-white/30">
          © {new Date().getFullYear()} {SITE.name}. Built with Next.js &
          Framer Motion.
        </p>
      </footer>
    </section>
  );
}
