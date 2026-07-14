export type Experience = {
  id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  subtitle?: string;
  technologies: string[];
  achievements: string[];
};

export const experiences: Experience[] = [
  {
    id: "sap-labs",
    role: "Software Developer 2",
    company: "SAP Labs",
    duration: "Jul 2023 – Present",
    location: "Bengaluru, Karnataka",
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
      "Architected and implemented the Circuit Breaker pattern in a multi-tenant Java backend service, reducing failure-path latency by 99% (5-min timeout → sub-second fail-fast) and eliminating thread-pool starvation across 100+ tenants during downstream outages.",
      "Optimized the PostgreSQL data-access layer via connection pooling, Singleton EntityManagerFactory, and SQL query/index tuning — improving database throughput by ~30% and cutting average REST API response time by 200+ ms.",
      "Built a cloud-native multi-tenant service provisioning platform with mTLS authentication, automating tenant onboarding and reducing manual provisioning effort by ~40%.",
      "Resolved a critical multi-tenant authorization defect exposing cross-tenant data by leading root-cause analysis and shipping a production hotfix within 24 hours, restoring tenant isolation with zero data loss.",
      "Built an API mocking and OpenAPI contract-testing framework, enabling backend-independent validation and reducing integration test cycles by ~50% across feature teams.",
    ],
  },
  {
    id: "accenture",
    role: "Application Development Analyst",
    company: "Accenture",
    duration: "Jan 2018 – Aug 2021",
    subtitle: "Enterprise Integration Engineer",
    location: "Client: AMPOL (previously CALTEX)",
    technologies: [
      "SAP PI/PO",
      "Integration Suite",
      "REST / SOAP",
      "Middleware",
      "Dynatrace",
    ],
    achievements: [
      "Designed, implemented, and deployed 50+ enterprise integration interfaces connecting 10+ distributed systems via message-based middleware.",
      "Owned the full lifecycle — mapping, prototyping, deployment, and 24×7 production support — resolving 95%+ of incidents within SLA.",
      "Optimized integration mappings and APIs for high-throughput enterprise workloads across heterogeneous systems.",
    ],
  },
];
