export type ArchNode = {
  id: string;
  label: string;
  description: string;
  icon: string;
};

export const architectureNodes: ArchNode[] = [
  {
    id: "client",
    label: "Client",
    description: "Web & API consumers across 100+ tenants",
    icon: "monitor",
  },
  {
    id: "gateway",
    label: "API Gateway",
    description: "mTLS auth, routing & rate limiting",
    icon: "shield",
  },
  {
    id: "breaker",
    label: "Circuit Breaker",
    description: "Fail-fast resilience with cached fallbacks",
    icon: "zap",
  },
  {
    id: "services",
    label: "Microservices",
    description: "Domain-driven Java / Spring Boot services",
    icon: "boxes",
  },
  {
    id: "pool",
    label: "Connection Pool",
    description: "Pooled, index-tuned data access layer",
    icon: "database",
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    description: "Multi-tenant relational datastore",
    icon: "hard-drive",
  },
  {
    id: "observability",
    label: "Observability",
    description: "Dynatrace metrics, alerting & CodeQL",
    icon: "activity",
  },
];
