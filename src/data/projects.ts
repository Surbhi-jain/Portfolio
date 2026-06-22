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
    title: "Microservices Voice Support Platform",
    featured: true,
    overview:
      "Real-time voice customer support platform with STT → processing → TTS pipeline serving browser-based conversations at sub-second latency.",
    architecture:
      "3-service microservices: Next.js frontend, Hono/Node.js API gateway, Python processing service with WebSocket streaming and document retrieval layer.",
    techStack: [
      "Next.js",
      "Hono",
      "Node.js",
      "Python",
      "WebSocket",
      "REST",
      "PostgreSQL",
    ],
    challenges: [
      "Low-latency bidirectional audio streaming in the browser",
      "Backend-independent testing across distributed services",
      "Accurate retrieval over markdown/PDF knowledge bases",
    ],
    solution: [
      "REST + WebSocket communication with async processing pipeline",
      "OpenAPI-driven contract testing and API mocking",
      "RAG layer over structured documentation for context-aware responses",
    ],
    impact: [
      "<1s end-to-end conversation latency",
      "~35% improvement in answer accuracy",
      "Fully decoupled services enabling independent deployment",
    ],
    github: "https://github.com/Surbhi-jain/voice-customer-support-system",
  },
  {
    id: "hydroponics",
    title: "IoT Automated Hydroponics System",
    badge: "PAN IIT Winner · Top 10 Global",
    overview:
      "End-to-end IoT control system processing live sensor streams to automate nutrient delivery with remote monitoring dashboard.",
    architecture:
      "Edge sensors → data pipeline → rule-based decision engine → actuator control → cloud dashboard for real-time monitoring.",
    techStack: [
      "IoT Sensors",
      "Python",
      "MQTT",
      "React",
      "Rule Engine",
      "Time-series DB",
    ],
    challenges: [
      "Real-time processing from 5+ heterogeneous sensors",
      "Reliable automation under variable environmental conditions",
      "Remote monitoring with minimal latency",
    ],
    solution: [
      "Rule-based decision logic with configurable thresholds",
      "Streaming data pipeline with anomaly detection",
      "Responsive dashboard for live system state",
    ],
    impact: [
      "Top 10 globally among 100+ PAN IIT teams",
      "Automated nutrient delivery across pH, moisture, temperature",
      "Full remote observability of hydroponics system",
    ],
  },
  {
    id: "circuit-breaker",
    title: "Multi-Tenant Circuit Breaker Service",
    overview:
      "Production circuit breaker implementation for a multi-tenant Java cloud service on SAP BTP, eliminating thread-pool starvation during outages.",
    architecture:
      "Client → API Gateway → Circuit Breaker Proxy → Microservices → PostgreSQL, with health checks and fallback responses.",
    techStack: [
      "Java",
      "Spring Boot",
      "Resilience4j",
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
