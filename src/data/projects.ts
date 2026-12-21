export type ProjectGroup = 'all' | 'featured' | 'backend-scale';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  timeline?: string;
  group: Exclude<ProjectGroup, 'all'>;
  prominent: boolean;
  description: string;
  features: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  /**
   * Add your real repository or deployment links here.
   * Empty strings automatically hide their buttons so no broken links appear.
   */
  githubUrl: string;
  demoUrl: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'distributed-payment-gateway-platform',
    number: '01',
    title: 'Distributed Payment Gateway Platform',
    timeline: 'November 2026 – Present',
    group: 'featured',
    prominent: true,
    description:
      'A PCI-aware distributed payment gateway supporting Card and Net Banking, designed around secure transaction processing, distributed architecture, and fault tolerance.',
    features: [
      'Built a PCI-aware distributed payment gateway supporting Card and Net Banking using Spring Boot + Spring WebFlux + Kafka, sustaining 10,000 transactions/sec.',
      'Engineered a PCI-aligned card vault with AES-256 and a browser-side JS SDK. Raw PANs exist in-memory for under 50 ms, never reaching logs, databases, or Kafka events.',
      'Implemented SAGA pattern with Outbox-guaranteed event publishing and Resilience4J circuit breakers across 6 microservices, eliminating double-charges and maintaining financial consistency under partial failures.',
      'Built a webhook delivery engine with HMAC-SHA256 signing and 7-attempt exponential backoff, and a batch nightly settlement engine computing per-merchant net payouts.',
    ],
    stack: ['Spring Boot', 'Spring WebFlux', 'Kafka', 'Resilience4J', 'SAGA Pattern'],
    image: '/assets/aistudio/razorpay_94cfc700.jpg',
    imageAlt:
      'Razorpay-inspired payment gateway interface showing card, UPI, and net banking checkout flows',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'ai-code-generation-saas-platform',
    number: '02',
    title: 'AI-Driven Code Generation SaaS Platform',
    timeline: 'December 2026 – Present',
    group: 'featured',
    prominent: true,
    description:
      'A distributed AI SaaS platform where users can generate complete React applications from natural-language prompts.',
    features: [
      'Built a distributed AI SaaS platform where users can generate full React applications from natural-language prompts (e.g., "Build a snake game in React") using Spring Boot + Spring AI.',
      'Implemented SSE-based real-time streaming supporting 10K+ concurrent sessions with sub-200 ms token latency and integrated MinIO object storage + NFS shared volumes for reliable code persistence.',
      'Deployed auto-updating build pods via Kubernetes + Fabric8 + Ingress, enabling instant live previews for generated projects with under 2-second cold-start preview times.',
      'Designed for production-grade load: 99.9% stream reliability, Kubernetes autoscaling, capable of serving 50K+ codegen requests/day with linear throughput.',
      'Added token quota tracking, RBAC, and subscription plans, making the platform multi-tenant and SaaS ready.',
    ],
    stack: ['Spring Boot', 'Spring AI', 'React', 'Kubernetes', 'Fabric8', 'MinIO', 'SSE'],
    image: '/assets/aistudio/lovable_833e9a00.jpg',
    imageAlt:
      'Lovable-inspired AI application builder interface showcasing prompt-driven template discovery and generation',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'connectsphere',
    number: '03',
    title: 'ConnectSphere',
    subtitle: 'Scalable Social Media Platform (LinkedIn Clone)',
    group: 'backend-scale',
    prominent: false,
    description:
      'A scalable social media platform designed with FAANG-scale architecture to support massive social networks with 900M+ users.',
    features: [
      'FAANG-Scale Architecture: Built with a microservices architecture designed to support massive social networks with 900M+ users.',
      'Kafka-Driven Real-Time Feeds: Uses Apache Kafka to power real-time news feeds and notifications efficiently at scale.',
      'High-Impact Tech Stack: Combines Spring Boot, Microservices, Kafka, Redis, and Neo4J.',
    ],
    stack: ['Spring Boot', 'Microservices', 'Kafka', 'Redis', 'Neo4J'],
    image: '/assets/aistudio/linkedin_8c8370b4.jpg',
    imageAlt:
      'ConnectSphere LinkedIn-inspired social networking platform across desktop and mobile views',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'stayvibe',
    number: '04',
    title: 'StayVibe',
    subtitle: 'Airbnb Backend Clone with Admin Dashboard',
    group: 'backend-scale',
    prominent: false,
    description:
      'A backend-focused accommodation booking platform featuring location-based discovery, booking workflows, and administrative management.',
    features: [
      'Geospatial Booking Engine: Features a production-grade booking system complete with location-based (geospatial) search and filtering.',
      'Transactional Workflows: Implements complex booking and payment workflows that directly translate to real-world fintech roles.',
      'Resume-Ready Stack: Built using Spring Boot, PostgreSQL, Elasticsearch, and JWT authentication.',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Elasticsearch', 'JWT'],
    image: '/assets/aistudio/airbnb_983fcf8d.jpg',
    imageAlt:
      'StayVibe Airbnb-inspired accommodation booking platform visual featuring a coastal villa',
    githubUrl: '',
    demoUrl: '',
  },
];
