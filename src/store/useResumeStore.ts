import { create } from 'zustand';

interface TooltipData {
  visible: boolean;
  x: number;
  y: number;
  nodeId: string | null;
}

interface ResumeState {
  // Hover state
  hoveredNodeId: string | null;
  setHoveredNode: (id: string | null) => void;

  // Selection state
  selectedNodeId: string | null;
  setSelectedNode: (id: string | null) => void;

  // Camera target for smooth transitions
  cameraTarget: [number, number, number] | null;
  setCameraTarget: (target: [number, number, number] | null) => void;

  // Tooltip state
  tooltipData: TooltipData;
  setTooltipData: (data: Partial<TooltipData>) => void;
  showTooltip: (nodeId: string, x: number, y: number) => void;
  hideTooltip: () => void;

  // Loading state
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useResumeStore = create<ResumeState>((set) => ({
  // Hover
  hoveredNodeId: null,
  setHoveredNode: (id) => set({ hoveredNodeId: id }),

  // Selection
  selectedNodeId: null,
  setSelectedNode: (id) => set({ selectedNodeId: id }),

  // Camera
  cameraTarget: null,
  setCameraTarget: (target) => set({ cameraTarget: target }),

  // Tooltip
  tooltipData: {
    visible: false,
    x: 0,
    y: 0,
    nodeId: null,
  },
  setTooltipData: (data) =>
    set((state) => ({
      tooltipData: { ...state.tooltipData, ...data },
    })),
  showTooltip: (nodeId, x, y) =>
    set({
      tooltipData: { visible: true, x, y, nodeId },
    }),
  hideTooltip: () =>
    set({
      tooltipData: { visible: false, x: 0, y: 0, nodeId: null },
    }),

  // Loading
  isLoading: true,
  setLoading: (loading) => set({ isLoading: loading }),
}));
