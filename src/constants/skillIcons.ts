// Skill icon URLs - only tested working URLs
// Using simple-icons CDN with verified icon names
export const SKILL_ICONS: Record<string, string> = {
  // Languages
  'Python': 'https://cdn.simpleicons.org/python',
  'Go': 'https://cdn.simpleicons.org/go',
  'Java': 'https://cdn.simpleicons.org/oracle',
  'JavaScript': 'https://cdn.simpleicons.org/javascript',
  'TypeScript': 'https://cdn.simpleicons.org/typescript',
  'JavaScript/TypeScript': 'https://cdn.simpleicons.org/typescript',
  'C++': 'https://cdn.simpleicons.org/cplusplus',

  // Frameworks
  'React': 'https://cdn.simpleicons.org/react',
  'Node.js': 'https://cdn.simpleicons.org/nodedotjs',
  'Flask': 'https://cdn.simpleicons.org/flask',
  'Django': 'https://cdn.simpleicons.org/django',
  'Spring': 'https://cdn.simpleicons.org/spring',
  'SpringBoot': 'https://cdn.simpleicons.org/springboot',
  'Express': 'https://cdn.simpleicons.org/express',
  'Next.js': 'https://cdn.simpleicons.org/nextdotjs',
  'Vue': 'https://cdn.simpleicons.org/vuedotjs',
  'Angular': 'https://cdn.simpleicons.org/angular',
  'Gin': 'https://cdn.simpleicons.org/go',

  // Databases
  'PostgreSQL': 'https://cdn.simpleicons.org/postgresql',
  'MongoDB': 'https://cdn.simpleicons.org/mongodb',
  'MySQL': 'https://cdn.simpleicons.org/mysql',
  'Redis': 'https://cdn.simpleicons.org/redis',
  'Supabase': 'https://cdn.simpleicons.org/supabase',

  // Cloud & DevOps
  'AWS': 'https://cdn.simpleicons.org/amazonaws',
  'Docker': 'https://cdn.simpleicons.org/docker',
  'Kubernetes': 'https://cdn.simpleicons.org/kubernetes',
  'Google Cloud': 'https://cdn.simpleicons.org/googlecloud',
  'GitLab': 'https://cdn.simpleicons.org/gitlab',
  'Jenkins': 'https://cdn.simpleicons.org/jenkins',
  'Vercel': 'https://cdn.simpleicons.org/vercel',
  'Cloudflare': 'https://cdn.simpleicons.org/cloudflare',

  // Tools
  'Git': 'https://cdn.simpleicons.org/git',
  'Linux': 'https://cdn.simpleicons.org/linux',
  'Nginx': 'https://cdn.simpleicons.org/nginx',
  'GraphQL': 'https://cdn.simpleicons.org/graphql',
};

// Get icon URL for a skill name (case-insensitive match)
export function getSkillIcon(skillName: string): string | null {
  const normalizedName = Object.keys(SKILL_ICONS).find(
    key => key.toLowerCase() === skillName.toLowerCase()
  );
  return normalizedName ? SKILL_ICONS[normalizedName] : null;
}
