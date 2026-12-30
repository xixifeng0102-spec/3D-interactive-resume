import type { NodeType, SkillCategory, ConnectionType } from '../types';

export const COLORS = {
  background: '#0a0e27',  // Dark cyberpunk background

  // Node types - cyberpunk neon colors
  education: '#00f0ff',    // Neon cyan
  experience: '#ff006e',   // Neon pink
  project: '#b400ff',      // Neon purple
  skill: '#39ff14',        // Neon green (base)

  // Skill categories - neon variants
  skillLanguage: '#ff6b00',   // Neon orange
  skillFramework: '#00d4ff',  // Neon blue
  skillDatabase: '#00ff88',   // Neon mint
  skillTool: '#9d9d9d',       // Silver
  skillCloud: '#80e5ff',      // Light cyan
  skillDevops: '#c77dff',     // Light purple
  skillTechnology: '#ffea00', // Neon yellow

  // Connections
  uses: '#00f0ff',
  learned: '#fbbf24',
  related: '#6b7280',
  deployed_on: '#22c55e',

  // UI - for dark cyberpunk background
  text: '#ffffff',
  textMuted: '#94a3b8',
  glass: 'rgba(15, 23, 42, 0.85)',
  glassBorder: 'rgba(0, 240, 255, 0.3)',
} as const;

export const NODE_SIZES: Record<NodeType, number> = {
  education: 1.0,
  experience: 1.2,
  project: 0.9,
  skill: 0.6,
};

export const SKILL_CATEGORY_COLORS: Record<SkillCategory, string> = {
  language: COLORS.skillLanguage,
  framework: COLORS.skillFramework,
  database: COLORS.skillDatabase,
  tool: COLORS.skillTool,
  cloud: COLORS.skillCloud,
  devops: COLORS.skillDevops,
  technology: COLORS.skillTechnology,
};

export const CONNECTION_COLORS: Record<ConnectionType, string> = {
  uses: COLORS.uses,
  learned: COLORS.learned,
  related: COLORS.related,
  deployed_on: COLORS.deployed_on,
};

export const CONNECTION_LINE_WIDTHS: Record<ConnectionType, number> = {
  uses: 2,
  learned: 1,
  related: 0.5,
  deployed_on: 1.5,
};

// High-quality crystal material config for MeshTransmissionMaterial
// Optimized for dark cyberpunk background with neon glow
export const GLASS_MATERIAL = {
  transmission: 0.3,  // Reduced for visibility on dark background
  thickness: 0.8,
  roughness: 0.05,
  ior: 1.8,
  chromaticAberration: 0.06,
  backside: true,
  samples: 64,
  resolution: 512,
  anisotropy: 0.3,
  distortion: 0.2,
  distortionScale: 0.3,
  temporalDistortion: 0.1,
  clearcoat: 1,
  clearcoatRoughness: 0.05,
  attenuationDistance: 0.5,
} as const;

// Get the color for a node based on its type and category
export function getNodeColor(type: NodeType, category?: SkillCategory): string {
  if (type === 'skill' && category) {
    return SKILL_CATEGORY_COLORS[category] || COLORS.skill;
  }
  return COLORS[type];
}
