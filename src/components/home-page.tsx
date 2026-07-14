"use client";

import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { BackToTop } from "@/components/layout/back-to-top";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { NoiseOverlay } from "@/components/effects/noise-overlay";
import { Hero } from "@/components/sections/hero";

const CustomCursor = dynamic(
  () =>
    import("@/components/effects/custom-cursor").then((m) => m.CustomCursor),
  { ssr: false },
);

const About = dynamic(() =>
  import("@/components/sections/about").then((m) => m.About),
);
const Experience = dynamic(() =>
  import("@/components/sections/experience").then((m) => m.Experience),
);
const Projects = dynamic(() =>
  import("@/components/sections/projects").then((m) => m.Projects),
);
const Architecture = dynamic(() =>
  import("@/components/sections/architecture").then((m) => m.Architecture),
);
const Skills = dynamic(() =>
  import("@/components/sections/skills").then((m) => m.Skills),
);
const Education = dynamic(() =>
  import("@/components/sections/education").then((m) => m.Education),
);
const Awards = dynamic(() =>
  import("@/components/sections/awards").then((m) => m.Awards),
);
const Achievements = dynamic(() =>
  import("@/components/sections/achievements").then((m) => m.Achievements),
);
const Contact = dynamic(() =>
  import("@/components/sections/contact").then((m) => m.Contact),
);

export function HomePage() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      <NoiseOverlay />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Architecture />
        <Skills />
        <Achievements />
        <Education />
        <Awards />
        <Contact />
      </main>
      <BackToTop />
    </>
  );
}
