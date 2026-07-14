export type Project = {
  id: string;
  title: string;
  badge?: string;
  overview: string;
  architecture: string;
  techStack: string[];
  challenges: string[];
  solution: string[];
  impact: string[];
  github?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "voice-support",
    title: "AI-Powered Voice Support Platform",
    featured: true,
    overview:
      "Real-time, browser-based voice customer support with a concurrent STT → processing → TTS pipeline delivering sub-second conversations.",
    architecture:
      "3-service microservices platform: Next.js frontend, Hono/Node.js API gateway, and a Python processing service — communicating over REST + WebSocket with a document retrieval layer for context.",
    techStack: [
      "Next.js",
      "Hono",
      "Node.js",
      "Python",
      "WebSocket",
      "REST",
    ],
    challenges: [
      "Low-latency bidirectional audio streaming in the browser",
      "Backend-independent testing across distributed services",
      "Accurate retrieval over markdown/PDF knowledge bases",
    ],
    solution: [
      "Concurrent STT → processing → TTS pipeline on a real-time streaming architecture",
      "REST + WebSocket API contracts for decoupled, independently deployable services",
      "Document retrieval layer over markdown/PDF sources for context-aware responses",
    ],
    impact: [
      "<1s end-to-end conversation latency",
      "~35% improvement in response accuracy",
      "Fully decoupled services enabling independent deployment",
    ],
    github: "https://github.com/Surbhi-jain/voice-customer-support-system",
  },
  {
    id: "hydroponics",
    title: "IoT Smart Agriculture Automation Platform",
    badge: "Winner · PAN IIT Global Hackathon 2023",
    overview:
      "End-to-end IoT backend ingesting live streams from 5+ sensors to automate nutrient delivery, with a scalable remote monitoring dashboard.",
    architecture:
      "Edge sensors → real-time data pipeline → rule-based decision engine → actuator control → cloud dashboard for live monitoring.",
    techStack: [
      "IoT Sensors",
      "Python",
      "Rule Engine",
      "Real-time Pipeline",
      "Dashboard",
    ],
    challenges: [
      "Real-time ingestion from 5+ heterogeneous sensors (pH, moisture, temperature)",
      "Reliable automation under variable environmental conditions",
      "Remote monitoring with minimal latency",
    ],
    solution: [
      "Rule-based decision logic with configurable thresholds",
      "Real-time streaming data pipeline for continuous automation",
      "Scalable remote monitoring dashboard for live system state",
    ],
    impact: [
      "Won among 100+ PAN IIT teams (Global Hackathon 2023)",
      "Automated nutrient delivery across pH, moisture & temperature",
      "Full remote observability of the hydroponics system",
    ],
  },
  {
    id: "circuit-breaker",
    title: "Multi-Tenant Circuit Breaker Service",
    overview:
      "Production circuit breaker for a multi-tenant Java cloud service on SAP BTP, eliminating thread-pool starvation during downstream outages.",
    architecture:
      "Client → API Gateway → Circuit Breaker Proxy → Microservices → PostgreSQL, with health checks, per-tenant isolation, and cached fallbacks.",
    techStack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "SAP BTP",
      "Dynatrace",
    ],
    challenges: [
      "5-minute timeout causing thread-pool exhaustion",
      "100+ tenants affected during downstream failures",
      "Zero-downtime deployment requirement",
    ],
    solution: [
      "Fail-fast circuit breaker with configurable thresholds",
      "Graceful degradation with cached fallback responses",
      "Per-tenant isolation and monitoring dashboards",
    ],
    impact: [
      "99% reduction in failure-path latency",
      "Eliminated thread-pool starvation across all tenants",
      "Sub-second fail-fast during downstream outages",
    ],
  },
];
