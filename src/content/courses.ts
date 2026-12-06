export interface LessonHighlight {
  title: string;
  file: string;
}

export interface Course {
  slug: string;
  title: string;
  badge: string;
  icon: string;
  chapters: string;
  category: "java" | "spring" | "frontend" | "systems" | "ai" | "perf" | "architecture" | string;
  description: string;
  tags: string[];
  curriculum: LessonHighlight[];
  readerHref: string;
}

export const COURSE_CATEGORIES = [
  { id: "all", label: "All Masterclasses" },
  { id: "java", label: "Java & JVM" },
  { id: "spring", label: "Spring & Cloud" },
  { id: "ai", label: "Agentic AI & GenAI" },
  { id: "systems", label: "System Design" },
  { id: "frontend", label: "Frontend & React" },
  { id: "perf", label: "Performance & SRE" },
] as const;

export const COURSES: Course[] = [
  {
    "slug": "modern-java-9-to-21-mastery",
    "title": "Modern Java 9 to 21 Mastery",
    "badge": "JAVA 21",
    "icon": "\u2615",
    "chapters": "13 Chapters",
    "category": "java",
    "description": "Comprehensive engineering deep dive into the JVM, Project Loom hardware realities, carrier thread pinning, and algebraic data modeling.",
    "tags": [
      "Java 21 LTS",
      "Virtual Threads",
      "Project Loom",
      "Pattern Matching",
      "Records",
      "Sequenced Collections"
    ],
    "curriculum": [
      {
        "title": "Day 01: Virtual Threads (Project Loom) & High-Throughput I/O Architecture",
        "file": "day-01-virtual-threads.md"
      },
      {
        "title": "Day 02: Structured Concurrency (`StructuredTaskScope`) & Scoped Values (`ScopedValue`)",
        "file": "day-02-structured-concurrency-and-scoped-values.md"
      },
      {
        "title": "Day 03: The Concurrency Matrix: Threads vs. CompletableFuture vs. Flow API",
        "file": "day-03-concurrency-matrix.md"
      },
      {
        "title": "Day 04: Local Variable Type Inference (`var`) & Type Safety",
        "file": "day-04-var-and-type-inference.md"
      },
      {
        "title": "Day 05: Text Blocks & Modern String Utilities",
        "file": "day-05-text-blocks-and-strings.md"
      },
      {
        "title": "Day 06: Switch Expressions & Exhaustiveness",
        "file": "day-06-switch-expressions.md"
      }
    ],
    "readerHref": "modern-java-9-to-21-book/book.html"
  },
  {
    "slug": "spring-boot-3-java-17-21-microservices-eip-mastery",
    "title": "Spring Boot 3 & Java 17/21 Microservices & EIP Mastery",
    "badge": "SPRING BOOT 3",
    "icon": "\ud83c\udf43",
    "chapters": "5 Chapters",
    "category": "spring",
    "description": "Enterprise microservice architectures: Spring Cloud Gateway, Actuator health probes, Kafka event bus, Camel 4 EIP routes, and DLQ patterns.",
    "tags": [
      "Spring Boot 3.x",
      "Spring Cloud",
      "Apache Kafka",
      "Apache Camel 4 EIP",
      "Resilience4j",
      "Docker"
    ],
    "curriculum": [
      {
        "title": "Day 01: Centralized Configuration Engine (Spring Cloud Config & Dynamic Refresh)",
        "file": "day-01-centralized-configuration.md"
      },
      {
        "title": "Day 02: Service Discovery & Health Probes (Eureka, Consul & Actuator Probes)",
        "file": "day-02-service-discovery-health-probes.md"
      },
      {
        "title": "Day 03: Enterprise API Gateway (Reactive Routing, JWT Security & Rate Limiting)",
        "file": "day-03-enterprise-api-gateway.md"
      },
      {
        "title": "Day 04: The Enterprise Event Bus (Kafka & Spring Cloud Stream)",
        "file": "day-04-event-bus-kafka.md"
      },
      {
        "title": "Day 05: Apache Camel 4 EIP Mastery (Enterprise Integration Patterns)",
        "file": "day-05-apache-camel-eip-mastery.md"
      }
    ],
    "readerHref": "spring-boot-3-microservices-book/book.html"
  },
  {
    "slug": "react-18-to-19-full-stack-mastery",
    "title": "React 18 to 19 Full-Stack Mastery",
    "badge": "REACT 19",
    "icon": "\u269b\ufe0f",
    "chapters": "33 Chapters",
    "category": "frontend",
    "description": "Staff-level frontend engineering: React 19 Actions, Compiler auto-memoization, concurrent transitions, optimistic UI, and enterprise architecture.",
    "tags": [
      "React 19",
      "React Compiler",
      "Server Components",
      "Actions",
      "useActionState",
      "Zustand",
      "TypeScript"
    ],
    "curriculum": [
      {
        "title": "3. Day 1 Deep Dive: State, Immutability & Snapshots",
        "file": "day-01-state-and-snapshots.md"
      },
      {
        "title": "4. The React Component Lifecycle: The Complete Engine Breakdown",
        "file": "day-01b-component-lifecycle-engine.md"
      },
      {
        "title": "6. Day 2 Deep Dive: Lists, Keys, Fiber Reconciliation & Lifting State Up",
        "file": "day-02-lists-keys-reconciliation.md"
      },
      {
        "title": "8. Day 3 Deep Dive: Controlled Forms, Derived State & Synthetic Events",
        "file": "day-03-forms-synthetic-events-derived-state.md"
      },
      {
        "title": "10. Day 4 Deep Dive: Side Effects & The Passive Effects Lifecycle (`useEffect`)",
        "file": "day-04-useeffect-passive-lifecycle.md"
      },
      {
        "title": "12. Day 5 Deep Dive: DOM Access & Mutable References (`useRef` + React 19 `ref`)",
        "file": "day-05-useref-doorbell-trigger-dom.md"
      }
    ],
    "readerHref": "react-mastery-book/book.html"
  },
  {
    "slug": "system-design-distributed-systems-mastery",
    "title": "System Design & Distributed Systems Mastery",
    "badge": "SYS-DESIGN",
    "icon": "\ud83c\udfd7\ufe0f",
    "chapters": "30 Chapters",
    "category": "systems",
    "description": "High-throughput distributed systems: consensus (Raft/Paxos), storage engine internals (LSM vs B-Tree), partition rebalancing, and FAANG case studies.",
    "tags": [
      "Distributed Systems",
      "Apache Kafka",
      "Cassandra",
      "Consistent Hashing",
      "Consensus",
      "Rate Limiting"
    ],
    "curriculum": [
      {
        "title": "Day 01: The Staff-Level System Design Framework, Hardware Physics & Capacity Economics",
        "file": "day-01-framework-capacity-and-hardware-physics.md"
      },
      {
        "title": "Day 02: Transport Protocols, HTTP/3 QUIC, gRPC & High-Concurrency Kernel Ingress",
        "file": "day-02-networking-protocols-and-kernel-ingress.md"
      },
      {
        "title": "Day 03: Traffic Engineering, Load Balancing & Advanced Consistent Hashing",
        "file": "day-03-traffic-engineering-and-consistent-hashing.md"
      },
      {
        "title": "Day 04: Distributed Caching Topologies, Invalidation & Memory Engines",
        "file": "day-04-caching-topologies-and-memory-engines.md"
      },
      {
        "title": "Day 05: API Gateway Architecture, Distributed Rate Limiting & Auth Ingress",
        "file": "day-05-api-gateway-and-rate-limiting.md"
      },
      {
        "title": "Day 06: Storage Engines: B+Trees vs LSM-Trees & Disk Internals",
        "file": "day-06-storage-engines-btree-vs-lsm.md"
      }
    ],
    "readerHref": "system-design-mastery-book/book.html"
  },
  {
    "slug": "agentic-java-enterprise-ai-systems",
    "title": "Agentic Java & Enterprise AI Systems",
    "badge": "AGENTIC-JAVA",
    "icon": "\ud83e\udd16",
    "chapters": "6 Chapters",
    "category": "ai",
    "description": "Production autonomous agents in Java: type-safe tool execution, durable state machine loops with Temporal, RAG, and multi-agent supervisor systems.",
    "tags": [
      "LangChain4j",
      "Spring AI",
      "Temporal Java SDK",
      "ReAct Framework",
      "Vector Databases",
      "Zero-Knowledge"
    ],
    "curriculum": [
      {
        "title": "Chapter 1: The Agentic Paradigm Shift & The ReAct Pattern in Java",
        "file": "day-01-foundations-and-react.md"
      },
      {
        "title": "Chapter 2: Java Records & Immutability in Agent State",
        "file": "day-02-records-and-state-immutability.md"
      },
      {
        "title": "Chapter 3: Reflection, Annotations & Dynamic Tool Discovery",
        "file": "day-03-reflection-and-tool-registry.md"
      },
      {
        "title": "Chapter 4: Event-Driven Autonomous SRE Agents & Resilient Messaging",
        "file": "day-04-event-driven-agents-and-messaging.md"
      },
      {
        "title": "Chapter 5: High-Throughput Tool Concurrency with Java 21 Virtual Threads (Project Loom) & Structured Concurrency",
        "file": "day-05-virtual-threads-and-concurrency.md"
      },
      {
        "title": "Chapter 6: Functional Java & Composable Prompt Pipelines",
        "file": "day-06-functional-prompt-pipelines.md"
      }
    ],
    "readerHref": "agentic-java-book/book.html"
  },
  {
    "slug": "practical-enterprise-genai-engineering",
    "title": "Practical Enterprise GenAI Engineering",
    "badge": "GENAI PRO",
    "icon": "\ud83e\udde0",
    "chapters": "1 Chapters",
    "category": "ai",
    "description": "Zero-jargon to production architect: Attention mechanics, tensor math, Apple Silicon acceleration, PyTorch transformer internals, and KV-cache math.",
    "tags": [
      "PyTorch",
      "Apple Silicon M4 Pro (MPS)",
      "Transformer Attention",
      "LoRA / QLoRA",
      "HNSW Vector Indexes"
    ],
    "curriculum": [
      {
        "title": "Day 00: The Zero-Jargon Foundation (Vector Embeddings & Dot Product Similarity)",
        "file": "day-00-zero-jargon-foundations.md"
      }
    ],
    "readerHref": "genai-mastery-book/book.html"
  },
  {
    "slug": "staff-java-low-level-design-machine-coding",
    "title": "Staff+ Java Low-Level Design & Machine Coding",
    "badge": "JAVA LLD",
    "icon": "\ud83e\udde9",
    "chapters": "1 Chapters",
    "category": "java",
    "description": "Staff/Principal machine coding: eliminating anemic models with rich aggregates, happens-before memory consistency, lock striping, and clean ports.",
    "tags": [
      "Java 17/21",
      "Domain-Driven Design (DDD)",
      "JMM & Concurrency",
      "StampedLock",
      "Hexagonal Architecture"
    ],
    "curriculum": [
      {
        "title": "Day 01: Modern Java Idioms in LLD (Records, Sealed Types & Rich Value Objects)",
        "file": "day-01-clean-architecture-ddd.md"
      }
    ],
    "readerHref": "lld-machine-coding-book/book.html"
  },
  {
    "slug": "sre-observability-chaos-engineering",
    "title": "SRE, Observability & Chaos Engineering",
    "badge": "SRE / CHAOS",
    "icon": "\ud83d\udcc8",
    "chapters": "1 Chapters",
    "category": "perf",
    "description": "Production reliability: pull-based time-series scraping, high-cardinality TSDB prevention, multi-window error budget burn rates, and chaos resilience.",
    "tags": [
      "Prometheus",
      "Grafana",
      "Alertmanager",
      "SLI/SLO Math",
      "Chaos Engineering",
      "Kubernetes"
    ],
    "curriculum": [
      {
        "title": "Day 01: Prometheus Time-Series Architecture & High-Cardinality Traps",
        "file": "day-01-prometheus-metrics-scraping.md"
      }
    ],
    "readerHref": "sre-chaos-mastery-book/book.html"
  },
  {
    "slug": "cost-optimized-gcp-cloud-architecture-for-java",
    "title": "Cost-Optimized GCP Cloud Architecture for Java",
    "badge": "GCP / FINOPS",
    "icon": "\u2601\ufe0f",
    "chapters": "1 Chapters",
    "category": "spring",
    "description": "Enterprise cloud architecture with a strict FinOps lens: GraalVM native image cold-start drop (8s to 68ms), scale-to-zero compute, zero idle VPC connectors.",
    "tags": [
      "Google Cloud Run",
      "GraalVM AOT",
      "Cloud SQL",
      "Pub/Sub",
      "Direct VPC Egress",
      "FinOps Budgets"
    ],
    "curriculum": [
      {
        "title": "Day 01: Cloud Run, GraalVM AOT & Serverless Microservices",
        "file": "day-01-cloud-run-serverless-spring.md"
      }
    ],
    "readerHref": "gcp-cloud-architecture-book/book.html"
  },
  {
    "slug": "high-volume-high-throughput-java-performance-engineering",
    "title": "High-Volume & High-Throughput Java Performance Engineering",
    "badge": "PERF / HIGH-VOL",
    "icon": "\u26a1",
    "chapters": "2 Chapters",
    "category": "perf",
    "description": "Processing millions of records & high message volumes: eliminating OFFSET/LIMIT scans, O(1) heap streaming, JDBC batching, and GC pause mitigation.",
    "tags": [
      "Claim Check Pattern",
      "Jackson Streaming",
      "Keyset Seek Paging",
      "reWriteBatchedInserts",
      "LMAX Disruptor",
      "AlloyDB"
    ],
    "curriculum": [
      {
        "title": "Day 01: Large Payload Processing & The Claim Check Pattern",
        "file": "day-01-large-payloads-claim-check-streaming.md"
      },
      {
        "title": "Day 02: Processing Millions of Database Records: Keyset Pagination & Bulk Streams",
        "file": "day-02-million-records-db-batching.md"
      }
    ],
    "readerHref": "high-volume-java-performance-book/book.html"
  },
  {
    "slug": "apache-camel-4-enterprise-integration-patterns-eip",
    "title": "Apache Camel 4 & Enterprise Integration Patterns (EIP)",
    "badge": "CAMEL / EIP",
    "icon": "\ud83d\udc2a",
    "chapters": "1 Chapters",
    "category": "spring",
    "description": "Industrial integration architecture: Camel Context anatomy, direct: vs seda: in-memory routing, bounded backpressure queues, and AI tool buses.",
    "tags": [
      "Apache Camel 4",
      "Spring Boot 3",
      "EIP Patterns",
      "direct: vs seda:",
      "Splitter/Aggregator",
      "LLM Tool Bus"
    ],
    "curriculum": [
      {
        "title": "Day 01: Core Architecture & In-Memory Endpoints (`direct:` vs `seda:`)",
        "file": "day-01-camel-core-eip-foundations.md"
      }
    ],
    "readerHref": "apache-camel-eip-book/book.html"
  },
  {
    "slug": "real-world-engineering-case-studies-mastery",
    "title": "Real-World Engineering Case Studies Mastery",
    "badge": "CASE STUDIES",
    "icon": "\ud83c\udfdb\ufe0f",
    "chapters": "1 Chapters",
    "category": "architecture",
    "description": "How elite engineering teams solved mission-critical production disasters, extreme scale bottlenecks, JVM GC cliffs, and split-brain crises (Staff & Principal Level).",
    "tags": [
      "Discord ScyllaDB",
      "Netflix Simian Army",
      "Stripe Idempotency",
      "WhatsApp Erlang",
      "Uber Schemaless",
      "Cloudflare WAF"
    ],
    "curriculum": [
      {
        "title": "Day 01: Discord \u2014 Trillions of Messages: Migrating from MongoDB to Cassandra to ScyllaDB",
        "file": "day-01-discord-trillions-of-messages-mongo-cassandra-scylladb.md"
      }
    ],
    "readerHref": "engineering-case-studies-book/book.html"
  },
  {
    "slug": "spring-batch-high-throughput-scale-mastery",
    "title": "Spring Batch High-Throughput & Scale Mastery",
    "badge": "SPRING BATCH",
    "icon": "\ud83d\udce6",
    "chapters": "2 Chapters",
    "category": "spring",
    "description": "High-volume data processing: Handling 10M to 100M+ records easily, zero-OOM cursor streaming, bulk DB batching, and fault-tolerant partitioning.",
    "tags": [
      "Spring Batch 5",
      "Java 21 LTS",
      "Chunk Architecture",
      "Local Partitioning",
      "reWriteBatchedInserts",
      "HikariCP"
    ],
    "curriculum": [
      {
        "title": "Day 01: High-Performance Spring Batch Architecture for Millions of Records",
        "file": "day-01-scaling-spring-batch-millions-records.md"
      },
      {
        "title": "Day 02: High-Performance Database Sinks: Native Bulk Inserts & Keyset Readers",
        "file": "day-02-native-bulk-inserts-and-keyset-readers.md"
      }
    ],
    "readerHref": "spring-batch-mastery-book/book.html"
  },
  {
    "slug": "spring-boot-3-microservices-observability-with-prometheus-grafana",
    "title": "Spring Boot 3 Microservices Observability with Prometheus & Grafana",
    "badge": "OBSERVABILITY",
    "icon": "\ud83d\udcc8",
    "chapters": "6 Chapters",
    "category": "spring",
    "description": "Production observability for Java microservices: TSDB Gorilla compression physics, Micrometer meter primitives, cardinality explosion mitigation, PromQL RED/USE math, and auto-provisioned Grafana.",
    "tags": [
      "Spring Boot 3.3.x",
      "Micrometer 1.12+",
      "Prometheus TSDB",
      "Grafana 10.4+",
      "PromQL",
      "Observation API"
    ],
    "curriculum": [
      {
        "title": "Day 01: Telemetry Foundations & The Prometheus TSDB Engine Internals",
        "file": "day-01-prometheus-tsdb-architecture-and-micrometer-internals.md"
      },
      {
        "title": "Day 02: Micrometer Primitives & Deep JVM/Container Instrumentation",
        "file": "day-02-micrometer-primitives-and-jvm-instrumentation.md"
      },
      {
        "title": "Day 03: Empirical Observability Disasters & Production Defenses",
        "file": "day-03-empirical-disasters-cardinality-and-quantile-fallacy.md"
      },
      {
        "title": "Day 04: PromQL for Staff Engineers & Golden Signal Engineering",
        "file": "day-04-promql-mastery-and-golden-signals.md"
      },
      {
        "title": "Day 05: Grafana Dashboards-as-Code & Enterprise Alerting",
        "file": "day-05-grafana-dashboards-as-code-and-alerting.md"
      },
      {
        "title": "Day 06: Complete Containerized Microservices Stack & Verification Lab",
        "file": "day-06-production-microservice-docker-compose-stack.md"
      }
    ],
    "readerHref": "prometheus-grafana-spring-boot-book/book.html"
  },
  {
    "slug": "enterprise-apache-kafka-with-spring-boot-3-google-cloud-gcp",
    "title": "Enterprise Apache Kafka with Spring Boot 3 & Google Cloud (GCP)",
    "badge": "KAFKA / GCP",
    "icon": "\u26a1",
    "chapters": "1 Chapters",
    "category": "spring",
    "description": "Staff/Principal event-driven architecture: Linux sendfile() zero-copy physics, KRaft consensus, GCP Managed Kafka PSC networking, rack-aware egress optimization, EOS/Outbox, and @RetryableTopic.",
    "tags": [
      "Apache Kafka 3.7+ (KRaft)",
      "Spring Boot 3.3+",
      "GCP Managed Kafka (GMK)",
      "SASL/OAUTHBEARER",
      "Transactional Outbox",
      "Java 21"
    ],
    "curriculum": [
      {
        "title": "Day 01: Kafka Storage Internals, Linux Kernel Physics & GCP Managed Kafka Architecture",
        "file": "day-01-kafka-storage-physics-kraft-and-gcp-architecture.md"
      }
    ],
    "readerHref": "kafka-gcp-spring-boot-book/book.html"
  },
  {
    "slug": "enterprise-rabbitmq-spring-boot-3-3-mastery",
    "title": "Enterprise RabbitMQ & Spring Boot 3.3+ Mastery",
    "badge": "RABBITMQ / AMQP",
    "icon": "\ud83d\udc07",
    "chapters": "10 Chapters",
    "category": "spring",
    "description": "Comprehensive guide to handling multi-format messages (JSON, Polymorphic @RabbitHandler, Protobuf, CloudEvents, Batch, Claim Check), 5 Exchange topologies, Correlated Confirms, Tiered DLQ Retries, RPC, and Sagas.",
    "tags": [
      "RabbitMQ 3.13/4.0",
      "Quorum Queues (Raft)",
      "RabbitMQ Streams",
      "Spring Boot 3.3+",
      "Java 21 Virtual Threads",
      "Transactional Outbox"
    ],
    "curriculum": [
      {
        "title": "Chapter 01: AMQP 0-9-1 Wire Protocol, Connection Multiplexing & Exchange Routing Topologies",
        "file": "day-01-amqp-wire-physics-and-exchange-topologies.md"
      },
      {
        "title": "Chapter 02: Multi-Format Message Engineering, Polymorphic Routing & Large Payload Patterns",
        "file": "day-02-multi-format-messages-polymorphism-and-claim-check.md"
      },
      {
        "title": "Chapter 03: Zero-Data-Loss Producers, Correlated Confirms, Returns & Transactional Outbox",
        "file": "day-03-producer-reliability-confirms-and-transactional-outbox.md"
      },
      {
        "title": "Chapter 04: Consumer Internals, Prefetch Physics, Manual Acks, Virtual Threads & Idempotency",
        "file": "day-04-consumer-concurrency-virtual-threads-prefetch-and-idempotency.md"
      },
      {
        "title": "Chapter 05: Poison Pill Isolation, Exponential Backoff Topologies, DLX/DLQ & Circuit Breakers",
        "file": "day-05-resilient-error-handling-delayed-retries-and-dlq-topologies.md"
      },
      {
        "title": "Chapter 06: Advanced Enterprise Patterns (RPC, Scatter-Gather, Priority, Sharding, Saga, Streams & Observability)",
        "file": "day-06-advanced-enterprise-patterns-rpc-saga-streams-and-observability.md"
      }
    ],
    "readerHref": "rabbitmq-spring-boot-book/book.html"
  }
];
