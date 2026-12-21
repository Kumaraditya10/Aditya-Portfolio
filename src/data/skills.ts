export type SkillCategoryKey =
  | 'languages'
  | 'backend'
  | 'microservices'
  | 'databases'
  | 'frontend'
  | 'cloud-devops'
  | 'testing-tools'
  | 'security'
  | 'genai'
  | 'fundamentals';

export interface SkillCategory {
  id: SkillCategoryKey;
  number: string;
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    number: '01',
    title: 'Programming Languages',
    skills: [
      'C',
      'Java',
      'Collections',
      'Multithreading',
      'Exception Handling',
      'JDBC',
      'Servlets',
      'JSP',
      'JavaScript (ES6+)',
      'Python',
      'SQL',
    ],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend & Frameworks',
    skills: [
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'Spring Cloud',
      'WebFlux',
    ],
  },
  {
    id: 'microservices',
    number: '03',
    title: 'Microservices & Messaging',
    skills: ['REST APIs', 'Kafka', 'API Gateway', 'Resilience4j', 'SAGA Pattern'],
  },
  {
    id: 'databases',
    number: '04',
    title: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'frontend',
    number: '05',
    title: 'Frontend',
    skills: ['React.js', 'Redux Toolkit', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'cloud-devops',
    number: '06',
    title: 'Cloud & DevOps',
    skills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'GitHub Actions', 'AWS (Basic)'],
  },
  {
    id: 'testing-tools',
    number: '07',
    title: 'Testing & Tools',
    skills: ['JUnit', 'Mockito', 'Swagger'],
  },
  {
    id: 'security',
    number: '08',
    title: 'Security',
    skills: ['JWT', 'OAuth 2.0', 'RBAC'],
  },
  {
    id: 'genai',
    number: '09',
    title: 'Generative AI',
    skills: [
      'Prompt Engineering',
      'Spring AI',
      'RAG',
      'MCP',
      'LLM Integration (OpenAI, Claude)',
      'Vector Databases',
    ],
  },
  {
    id: 'fundamentals',
    number: '10',
    title: 'Computer Science Fundamentals',
    skills: [
      'DSA',
      'OOP',
      'DBMS',
      'CN',
      'OS',
      'Design Patterns',
      'HLD/LLD',
      'Caching',
      'Load Balancing',
    ],
  },
];
