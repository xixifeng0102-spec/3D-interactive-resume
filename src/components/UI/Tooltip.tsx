import { useResumeStore } from '../../store/useResumeStore';
import { resumeData, getNodeTitle } from '../../data/resume-data';
import { COLORS, getNodeColor } from '../../constants/theme';

export default function Tooltip() {
  const { tooltipData } = useResumeStore();

  if (!tooltipData.visible || !tooltipData.nodeId) return null;

  const node = resumeData.nodes.find((n) => n.id === tooltipData.nodeId);
  if (!node) return null;

  const title = getNodeTitle(node);
  const typeColor = getNodeColor(node.type, node.category);

  // Get subtitle based on node type
  const getSubtitle = () => {
    switch (node.type) {
      case 'education':
        return node.degree;
      case 'experience':
        return node.role;
      case 'project':
        return node.description;
      case 'skill':
        return node.category ? `${node.category} • Proficiency: ${node.proficiency}/5` : undefined;
      default:
        return undefined;
    }
  };

  const subtitle = getSubtitle();

  return (
    <div
      className="fixed pointer-events-none z-50 max-w-xs"
      style={{
        left: tooltipData.x + 15,
        top: tooltipData.y + 15,
      }}
    >
      {/* Glassmorphism card - light theme */}
      <div
        className="p-4 rounded-xl backdrop-blur-md border"
        style={{
          background: COLORS.glass,
          borderColor: COLORS.glassBorder,
          boxShadow: `0 8px 32px rgba(0, 0, 0, 0.1), 0 0 0 1px ${typeColor}40`,
        }}
      >
        {/* Type badge */}
        <div
          className="inline-block px-2 py-0.5 rounded text-xs font-medium mb-2 uppercase tracking-wider"
          style={{
            background: `${typeColor}20`,
            color: typeColor,
          }}
        >
          {node.type}
          {node.type_tag && ` • ${node.type_tag}`}
        </div>

        {/* Title */}
        <h3 className="font-bold text-lg mb-1" style={{ color: COLORS.text }}>{title}</h3>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-sm mb-2" style={{ color: COLORS.textMuted }}>{subtitle}</p>
        )}

        {/* Duration/Period */}
        {node.duration && (
          <p className="text-xs mb-2" style={{ color: COLORS.textMuted }}>{node.duration}</p>
        )}

        {/* Location */}
        {node.location && (
          <p className="text-xs mb-2" style={{ color: COLORS.textMuted }}>{node.location}</p>
        )}

        {/* GPA for education */}
        {node.gpa && (
          <p className="text-sm mb-2" style={{ color: typeColor }}>GPA: {node.gpa}</p>
        )}

        {/* Highlights */}
        {node.highlights && node.highlights.length > 0 && (
          <ul className="text-sm mt-2 space-y-1" style={{ color: COLORS.text }}>
            {node.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="flex items-start">
                <span style={{ color: typeColor }} className="mr-2">•</span>
                <span>{h}</span>
              </li>
            ))}
            {node.highlights.length > 3 && (
              <li className="text-xs" style={{ color: COLORS.textMuted }}>
                +{node.highlights.length - 3} more...
              </li>
            )}
          </ul>
        )}

        {/* Technologies */}
        {node.technologies && node.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {node.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-xs rounded"
                style={{
                  background: 'rgba(0, 0, 0, 0.05)',
                  color: COLORS.textMuted
                }}
              >
                {tech}
              </span>
            ))}
            {node.technologies.length > 5 && (
              <span className="px-2 py-0.5 text-xs" style={{ color: COLORS.textMuted }}>
                +{node.technologies.length - 5}
              </span>
            )}
          </div>
        )}

        {/* Subskills for skill nodes */}
        {node.subskills && node.subskills.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {node.subskills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 text-xs rounded"
                style={{
                  background: 'rgba(0, 0, 0, 0.05)',
                  color: COLORS.textMuted
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
