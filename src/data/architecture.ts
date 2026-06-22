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
    description: "Web & mobile applications",
    icon: "monitor",
  },
  {
    id: "gateway",
    label: "API Gateway",
    description: "Auth, routing, rate limiting",
    icon: "shield",
  },
  {
    id: "services",
    label: "Microservices",
    description: "Domain-driven Java services",
    icon: "boxes",
  },
  {
    id: "kafka",
    label: "Kafka",
    description: "Event streaming & async messaging",
    icon: "zap",
  },
  {
    id: "redis",
    label: "Redis",
    description: "In-memory cache & session store",
    icon: "database",
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    description: "Primary relational datastore",
    icon: "hard-drive",
  },
  {
    id: "monitoring",
    label: "Monitoring",
    description: "Dynatrace, metrics & alerting",
    icon: "activity",
  },
];
