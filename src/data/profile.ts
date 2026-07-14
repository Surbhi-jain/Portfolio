export const aboutCards = [
  {
    title: "6.5+ Years Experience",
    description:
      "Building high-performance, multi-tenant production backend services on cloud-native platforms.",
    icon: "clock",
  },
  {
    title: "Java & Spring Boot",
    description:
      "Production-grade microservices with Spring Boot, Hibernate, JPA, and clean REST API design.",
    icon: "coffee",
  },
  {
    title: "Distributed Systems",
    description:
      "Resilient, concurrent services with circuit breakers, fault tolerance, and high availability.",
    icon: "network",
  },
  {
    title: "PostgreSQL & Data",
    description:
      "Connection pooling, query and index tuning that improved throughput by ~30%.",
    icon: "database",
  },
  {
    title: "Multi-Tenant Architecture",
    description:
      "Securely served 100+ enterprise tenants with strict isolation and zero data leakage.",
    icon: "layers",
  },
  {
    title: "Security & mTLS",
    description:
      "mTLS authentication, OAuth2/JWT, and multi-tenant authorization done right.",
    icon: "shield",
  },
  {
    title: "SAP BTP & Cloud Foundry",
    description:
      "Cloud-native service brokers, automated provisioning, and CI/CD on SAP BTP.",
    icon: "cloud",
  },
  {
    title: "Production Debugging",
    description:
      "Root-cause analysis and 24-hour hotfixes under pressure with observability tooling.",
    icon: "zap",
  },
] as const;

export const achievements = [
  {
    value: 99,
    suffix: "%",
    label: "Latency Reduction",
    description: "Circuit breaker fail-fast vs 5-min timeout",
  },
  {
    value: 100,
    suffix: "+",
    label: "Enterprise Tenants",
    description: "Zero cross-tenant data leakage",
  },
  {
    value: 30,
    suffix: "%",
    label: "DB Throughput Gain",
    description: "Connection pooling & query tuning",
  },
  {
    value: 50,
    suffix: "+",
    label: "Integrations Shipped",
    description: "Enterprise interfaces at Accenture",
  },
] as const;

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Java", "Python", "JavaScript"],
  },
  {
    category: "Frameworks",
    items: ["Spring Boot", "Hibernate", "JPA", "Node.js"],
  },
  {
    category: "Backend",
    items: [
      "REST APIs",
      "Microservices",
      "API Design",
      "Multi-Tenant Architecture",
      "mTLS",
    ],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "SQL", "Query Optimization", "Index Tuning"],
  },
  {
    category: "Distributed Systems",
    items: ["Concurrency", "Fault Tolerance", "OAuth2 / JWT", "System Design"],
  },
  {
    category: "Cloud & DevOps",
    items: ["SAP BTP", "Cloud Foundry", "CI/CD", "Git"],
  },
  {
    category: "Testing & Observability",
    items: ["Contract Testing", "API Mocking", "JMeter", "Dynatrace", "Sonar", "CodeQL"],
  },
];

// Flat list kept for lightweight usages
export const skills = skillGroups.flatMap((g) => g.items);
