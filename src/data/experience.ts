export type Experience = {
  id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  technologies: string[];
  achievements: string[];
};

export const experiences: Experience[] = [
  {
    id: "sap-labs",
    role: "Software Developer 2",
    company: "SAP Labs",
    duration: "Jul 2023 – Present",
    location: "Bengaluru",
    technologies: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "SAP BTP",
      "Cloud Foundry",
      "mTLS",
      "OpenAPI",
    ],
    achievements: [
      "Designed Circuit Breaker pattern reducing failure-path latency by 99% (5-min timeout to sub-second fail-fast) across 100+ tenants.",
      "Implemented connection pooling, Singleton EntityManagerFactory, and SQL index tuning — improving DB throughput ~30% and cutting API latency 200+ ms.",
      "Built SAP BTP service broker with mTLS authentication, automating onboarding and reducing manual provisioning ~40%.",
      "Resolved critical multi-tenant security defect; shipped production hotfix within 24 hours with zero data loss.",
      "Developed API mocking & contract-testing tool from OpenAPI specs, reducing integration validation time ~50%.",
    ],
  },
  {
    id: "accenture",
    role: "Application Development Analyst",
    company: "Accenture",
    duration: "Jan 2018 – Aug 2021",
    location: "Client: AMPOL (CALTEX)",
    technologies: [
      "SAP PI/PO",
      "Integration Suite",
      "REST/SOAP",
      "Middleware",
      "Dynatrace",
    ],
    achievements: [
      "Designed, built, and tested 50+ SAP PI/PO integration interfaces across full lifecycle with 24×7 production support.",
      "Connected 10+ enterprise systems via middleware, resolving 95%+ of incidents within SLA.",
      "Built distributed cloud services improving resiliency during downstream failures.",
      "Optimized APIs and integration mappings for high-throughput enterprise workloads.",
    ],
  },
];
