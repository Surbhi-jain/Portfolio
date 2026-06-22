export const aboutCards = [
  {
    title: "5+ Years Experience",
    description:
      "Designing and shipping distributed, multi-tenant cloud services at enterprise scale.",
    icon: "clock",
  },
  {
    title: "Java & Spring Boot",
    description:
      "Production-grade microservices with Spring MVC, Hibernate, JPA, and REST APIs.",
    icon: "coffee",
  },
  {
    title: "Kafka & Event Streaming",
    description:
      "Asynchronous messaging patterns for resilient, decoupled distributed systems.",
    icon: "zap",
  },
  {
    title: "Redis Caching",
    description:
      "In-memory caching strategies that cut latency and reduce database load.",
    icon: "database",
  },
  {
    title: "Docker & Kubernetes",
    description:
      "Containerized deployments with orchestration for cloud-native workloads.",
    icon: "box",
  },
  {
    title: "AWS & Cloud",
    description:
      "SAP BTP, Cloud Foundry, service brokers, and multi-tenant platform engineering.",
    icon: "cloud",
  },
  {
    title: "Microservices",
    description:
      "Fault-tolerant service decomposition with circuit breakers and API gateways.",
    icon: "layers",
  },
  {
    title: "System Design",
    description:
      "End-to-end architecture for high availability, security, and performance.",
    icon: "network",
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
    value: 99.99,
    suffix: "%",
    label: "Availability",
    description: "Fault-tolerant cloud services",
    decimals: 2,
  },
  {
    value: 30,
    suffix: "%",
    label: "DB Throughput Gain",
    description: "Connection pooling & query tuning",
  },
] as const;

export const skills = [
  "Java",
  "Spring Boot",
  "Kafka",
  "Redis",
  "Docker",
  "Kubernetes",
  "AWS",
  "PostgreSQL",
  "ElasticSearch",
  "REST APIs",
  "System Design",
] as const;
