import type { ResumeData } from '../types';

export const resumeData: ResumeData = {
  personal: {
    name: "Huizhirong (Jason) Guo",
    email: "jason.ghzr@gmail.com",
    phone: "(+1) 669-214-8407",
    linkedin: "www.linkedin.com/in/jasonguo1104",
    github: "https://github.com/PlonGuo"
  },

  nodes: [
    // ============ EDUCATION ============
    {
      id: "northeastern",
      type: "education",
      school: "Northeastern University",
      degree: "Master of Science in Computer Science",
      location: "Oakland, CA",
      duration: "Sep 2024 - Dec 2026",
      gpa: "4.0/4.0",
      coursework: [
        "Distributed Systems",
        "Algorithm Design",
        "Software Engineering",
        "Database Systems",
        "Cloud Computing"
      ],
      importance: 0.9,
      position: { x: 0, y: 5, z: 0 }
    },
    {
      id: "santa-clara",
      type: "education",
      school: "Santa Clara University",
      degree: "Bachelor of Science in Computer Science and Mathematics",
      location: "Santa Clara, CA",
      duration: "Sep 2020 - Jun 2024",
      importance: 0.85,
      position: { x: -3, y: 5, z: 0 }
    },

    // ============ WORK EXPERIENCE ============
    {
      id: "next-play-games",
      type: "experience",
      company: "Next Play Games Inc.",
      role: "Software Engineer Intern",
      location: "Remote",
      duration: "Sep 2025 - Dec 2025",
      type_tag: "startup",
      highlights: [
        "B2B coach dashboard using React, TypeScript, Vite",
        "Stripe Payment integration with webhook processing",
        "React Native mobile apps (SpotLingo) with OAuth",
        "AI-powered coaching with OpenAI API",
        "Supabase Edge Functions with GPT-4o mini fine-tuning pipeline",
        "RevenueCat subscription management"
      ],
      technologies: ["React", "TypeScript", "Vite", "React Native", "Supabase", "Stripe", "OpenAI API", "OAuth", "RevenueCat"],
      importance: 1.0,
      position: { x: 5, y: 2, z: 0 }
    },
    {
      id: "gesafe-wealth",
      type: "experience",
      company: "Beijing Gesafe WEALTH Advisory Co., Ltd.",
      role: "Backend Engineer Intern",
      location: "Beijing, China",
      duration: "Jun 2025 - Aug 2025",
      highlights: [
        "Django REST framework workflow automation (35% time reduction)",
        "Flask + MongoDB RESTful APIs with sub-200ms response",
        "MySQL schema design (60% speed improvement)",
        "Payment integration and automated reporting"
      ],
      technologies: ["Django", "Flask", "MongoDB", "MySQL", "Python"],
      importance: 0.85,
      position: { x: 5, y: 0, z: 0 }
    },

    // ============ PROJECTS ============
    {
      id: "makeform-ai",
      type: "project",
      name: "Makeform.ai",
      description: "AI-assisted form builder platform",
      highlights: [
        "Built with Cursor AI-assisted coding",
        "Modern design with Shadcn/ui",
        "Nextra + MDX documentation site",
        "80% increase in organic traffic (SEO)",
        "Reusable component library"
      ],
      technologies: ["React", "Next.js", "Shadcn/ui", "Nextra", "MDX"],
      importance: 0.8,
      position: { x: -5, y: 2, z: 0 }
    },
    {
      id: "go-chatroom",
      type: "project",
      name: "Go ChatRoom",
      description: "Real-time WebSocket chat server",
      highlights: [
        "WebSocket messaging with sub-50ms latency",
        "Redis caching (70% query reduction)",
        "Kafka message queue (1K+ msg/s)",
        "WebRTC video calling with adaptive bitrate"
      ],
      technologies: ["Go", "Gin", "Redis", "WebSocket", "Kafka", "WebRTC"],
      importance: 0.75,
      position: { x: -5, y: 0, z: 0 }
    },
    {
      id: "ai-cloud-account",
      type: "project",
      name: "AI Cloud Account System",
      description: "Enterprise account management system",
      highlights: [
        "Spring Security + JWT (10K+ daily sessions, 99.9% uptime)",
        "Async task processing (5min → 30s)",
        "Server-Sent Events (500+ concurrent connections)",
        "Redis distributed locks with Redisson (5-node cluster)"
      ],
      technologies: ["Java", "SpringBoot", "Spring Security", "JWT", "Redis", "Redisson", "SSE"],
      importance: 0.75,
      position: { x: -3, y: -2, z: 0 }
    },

    // ============ SKILLS - Languages ============
    {
      id: "python",
      type: "skill",
      category: "language",
      name: "Python",
      proficiency: 5,
      importance: 0.7,
      position: { x: -4.5, y: -5, z: 0 }
    },
    {
      id: "javascript",
      type: "skill",
      category: "language",
      name: "JavaScript/TypeScript",
      proficiency: 5,
      importance: 0.7,
      position: { x: -1.5, y: -5, z: 0 }
    },
    {
      id: "go",
      type: "skill",
      category: "language",
      name: "Go",
      proficiency: 4,
      importance: 0.6,
      position: { x: 0, y: -5, z: 0 }
    },
    {
      id: "cpp",
      type: "skill",
      category: "language",
      name: "C++",
      proficiency: 3,
      importance: 0.5,
      position: { x: 2, y: -5, z: 0 }
    },
    {
      id: "java",
      type: "skill",
      category: "language",
      name: "Java",
      proficiency: 4,
      importance: 0.6,
      position: { x: 4, y: -5, z: 0 }
    },

    // ============ SKILLS - Frameworks ============
    {
      id: "react",
      type: "skill",
      category: "framework",
      name: "React",
      proficiency: 5,
      importance: 0.7,
      position: { x: -4, y: -3, z: 0 }
    },
    {
      id: "django",
      type: "skill",
      category: "framework",
      name: "Django",
      proficiency: 4,
      importance: 0.6,
      position: { x: -2, y: -3, z: 0 }
    },
    {
      id: "angular",
      type: "skill",
      category: "framework",
      name: "Angular",
      proficiency: 3,
      importance: 0.5,
      position: { x: 0, y: -3, z: 0 }
    },
    {
      id: "gin",
      type: "skill",
      category: "framework",
      name: "Gin",
      proficiency: 4,
      importance: 0.6,
      position: { x: 2, y: -3, z: 0 }
    },
    {
      id: "nextjs",
      type: "skill",
      category: "framework",
      name: "Next.js",
      proficiency: 4,
      importance: 0.6,
      position: { x: 4, y: -3, z: 0 }
    },
    {
      id: "nodejs",
      type: "skill",
      category: "framework",
      name: "Node.js",
      proficiency: 4,
      importance: 0.6,
      position: { x: -4, y: -1, z: 0 }
    },
    {
      id: "express",
      type: "skill",
      category: "framework",
      name: "Express",
      proficiency: 4,
      importance: 0.6,
      position: { x: -2, y: -1, z: 0 }
    },
    {
      id: "springboot",
      type: "skill",
      category: "framework",
      name: "SpringBoot",
      proficiency: 4,
      importance: 0.6,
      position: { x: 0, y: -1, z: 0 }
    },

    // ============ SKILLS - Databases & Tools ============
    {
      id: "git",
      type: "skill",
      category: "tool",
      name: "Git",
      proficiency: 5,
      importance: 0.7,
      position: { x: 2, y: -1, z: 0 }
    },
    {
      id: "supabase",
      type: "skill",
      category: "database",
      name: "Supabase",
      proficiency: 4,
      importance: 0.6,
      position: { x: 4, y: -1, z: 0 }
    },
    {
      id: "mongodb",
      type: "skill",
      category: "database",
      name: "MongoDB",
      proficiency: 4,
      importance: 0.6,
      position: { x: -3, y: -6, z: 0 }
    },
    {
      id: "postgresql",
      type: "skill",
      category: "database",
      name: "PostgreSQL",
      proficiency: 4,
      importance: 0.6,
      position: { x: -1, y: -6, z: 0 }
    },
    {
      id: "mysql",
      type: "skill",
      category: "database",
      name: "MySQL",
      proficiency: 4,
      importance: 0.6,
      position: { x: 1, y: -6, z: 0 }
    },
    {
      id: "redis",
      type: "skill",
      category: "database",
      name: "Redis",
      proficiency: 4,
      importance: 0.6,
      position: { x: 3, y: -6, z: 0 }
    },
    {
      id: "docker",
      type: "skill",
      category: "tool",
      name: "Docker",
      proficiency: 4,
      importance: 0.6,
      position: { x: -3, y: -2, z: 0 }
    },

    // ============ SKILLS - Cloud & DevOps ============
    {
      id: "aws",
      type: "skill",
      category: "cloud",
      name: "AWS",
      subskills: ["S3", "Lambda", "DynamoDB", "CloudWatch"],
      proficiency: 4,
      importance: 0.6,
      position: { x: -1, y: -2, z: 0 }
    },
    {
      id: "gitlab",
      type: "skill",
      category: "devops",
      name: "GitLab",
      proficiency: 3,
      importance: 0.5,
      position: { x: 1, y: -2, z: 0 }
    },
    {
      id: "jenkins",
      type: "skill",
      category: "devops",
      name: "Jenkins",
      proficiency: 3,
      importance: 0.5,
      position: { x: 3, y: -2, z: 0 }
    },
    {
      id: "vercel",
      type: "skill",
      category: "cloud",
      name: "Vercel",
      proficiency: 4,
      importance: 0.6,
      position: { x: -3, y: -4, z: 0 }
    },
    {
      id: "cloudflare",
      type: "skill",
      category: "cloud",
      name: "Cloudflare",
      proficiency: 3,
      importance: 0.5,
      position: { x: -1, y: -4, z: 0 }
    },

    // ============ SKILLS - Technologies ============
    {
      id: "microservices",
      type: "skill",
      category: "technology",
      name: "Microservices",
      proficiency: 4,
      importance: 0.6,
      position: { x: 1, y: -4, z: 0 }
    },
    {
      id: "restful-api",
      type: "skill",
      category: "technology",
      name: "RESTful APIs",
      proficiency: 5,
      importance: 0.7,
      position: { x: 3, y: -4, z: 0 }
    },
    {
      id: "websocket",
      type: "skill",
      category: "technology",
      name: "WebSocket",
      proficiency: 4,
      importance: 0.6,
      position: { x: -2, y: -7, z: 0 }
    },
    {
      id: "jwt",
      type: "skill",
      category: "technology",
      name: "JWT",
      proficiency: 4,
      importance: 0.6,
      position: { x: 0, y: -7, z: 0 }
    }
  ],

  connections: [
    // Next Play Games connections
    { from: "next-play-games", to: "react", strength: 1.0, type: "uses" },
    { from: "next-play-games", to: "javascript", strength: 1.0, type: "uses" },
    { from: "next-play-games", to: "supabase", strength: 0.9, type: "uses" },
    { from: "next-play-games", to: "nodejs", strength: 0.8, type: "uses" },
    { from: "next-play-games", to: "restful-api", strength: 0.9, type: "uses" },
    { from: "next-play-games", to: "jwt", strength: 0.7, type: "uses" },

    // Gesafe Wealth connections
    { from: "gesafe-wealth", to: "python", strength: 1.0, type: "uses" },
    { from: "gesafe-wealth", to: "django", strength: 0.9, type: "uses" },
    { from: "gesafe-wealth", to: "mongodb", strength: 0.8, type: "uses" },
    { from: "gesafe-wealth", to: "mysql", strength: 0.8, type: "uses" },
    { from: "gesafe-wealth", to: "restful-api", strength: 0.9, type: "uses" },

    // Makeform.ai connections
    { from: "makeform-ai", to: "react", strength: 0.9, type: "uses" },
    { from: "makeform-ai", to: "nextjs", strength: 1.0, type: "uses" },
    { from: "makeform-ai", to: "javascript", strength: 0.9, type: "uses" },
    { from: "makeform-ai", to: "vercel", strength: 0.7, type: "deployed_on" },

    // Go ChatRoom connections
    { from: "go-chatroom", to: "go", strength: 1.0, type: "uses" },
    { from: "go-chatroom", to: "gin", strength: 1.0, type: "uses" },
    { from: "go-chatroom", to: "redis", strength: 0.9, type: "uses" },
    { from: "go-chatroom", to: "websocket", strength: 1.0, type: "uses" },
    { from: "go-chatroom", to: "docker", strength: 0.6, type: "uses" },

    // AI Cloud Account System connections
    { from: "ai-cloud-account", to: "java", strength: 1.0, type: "uses" },
    { from: "ai-cloud-account", to: "springboot", strength: 1.0, type: "uses" },
    { from: "ai-cloud-account", to: "redis", strength: 0.9, type: "uses" },
    { from: "ai-cloud-account", to: "jwt", strength: 0.9, type: "uses" },
    { from: "ai-cloud-account", to: "microservices", strength: 0.8, type: "uses" },

    // Education to coursework/skills connections
    { from: "northeastern", to: "python", strength: 0.7, type: "learned" },
    { from: "northeastern", to: "cpp", strength: 0.6, type: "learned" },
    { from: "northeastern", to: "java", strength: 0.6, type: "learned" },
    { from: "santa-clara", to: "python", strength: 0.6, type: "learned" },
    { from: "santa-clara", to: "java", strength: 0.6, type: "learned" },

    // Cross-connections between similar technologies
    { from: "react", to: "nextjs", strength: 0.8, type: "related" },
    { from: "mongodb", to: "postgresql", strength: 0.6, type: "related" },
    { from: "postgresql", to: "mysql", strength: 0.7, type: "related" },
    { from: "aws", to: "vercel", strength: 0.5, type: "related" },
    { from: "docker", to: "microservices", strength: 0.7, type: "related" }
  ]
};

// Helper to get node by ID
export function getNodeById(id: string) {
  return resumeData.nodes.find(node => node.id === id);
}

// Helper to get node position as object
export function getNodePosition(node: { position: { x: number; y: number; z: number } }): { x: number; y: number; z: number } {
  return { x: node.position.x, y: node.position.y, z: node.position.z };
}

// Helper to get node display title
export function getNodeTitle(node: typeof resumeData.nodes[number]): string {
  switch (node.type) {
    case 'education':
      return node.school || 'Education';
    case 'experience':
      return node.company || 'Experience';
    case 'project':
      return node.name || 'Project';
    case 'skill':
      return node.name || 'Skill';
    default:
      return 'Node';
  }
}
