# 3D Interactive Resume

Cyberpunk-themed 3D interactive resume visualization using React Three Fiber.

## Development

```bash
pnpm dev    # Start dev server on http://localhost:5173
pnpm build  # Production build
pnpm preview # Preview production build
```

## Project Structure

```
src/
├── components/
│   ├── Scene.tsx              # Main 3D scene
│   ├── Background/            # Space background with stars
│   ├── Nodes/                 # Resume nodes (education, experience, project, skill)
│   ├── Connections/           # Lines connecting related nodes
│   ├── Camera/                # Camera controls
│   ├── Effects/               # Post-processing (bloom, vignette)
│   └── UI/                    # HTML overlay (tooltip, loading)
├── data/resume-data.ts        # Resume content
├── store/useResumeStore.ts    # Zustand state
├── types/index.ts             # TypeScript interfaces
└── constants/theme.ts         # Colors, sizes, materials
```

## Tech Stack

- **Framework**: Vite + React 18 + TypeScript
- **3D**: React Three Fiber + @react-three/drei + @react-three/postprocessing
- **State**: Zustand
- **Styling**: Tailwind CSS v4

## UI Testing

使用 webapp-testing skill 进行自动化 UI 测试：

```bash
# 启动服务器并运行测试
python .claude/skills/webapp-testing/scripts/with_server.py \
  --server "pnpm dev" \
  --port 5173 \
  -- python src/tests/ui-test.py
```

测试脚本位于 `src/tests/ui-test.py`，用于验证：
- 3D 场景加载
- Canvas 渲染
- 节点交互（hover/click）
- 相机控制
- UI overlay 显示

## Features

- **Glassmorphism nodes**: Semi-transparent crystalline nodes using MeshTransmissionMaterial
- **Billboard labels**: Text labels that always face the camera
- **Connection lines**: Curved lines showing relationships between nodes
- **Post-processing**: Bloom, vignette, chromatic aberration effects
- **Interactive**: Hover to highlight connections, click to focus camera
- **Cyberpunk theme**: Dark space background with neon colors

## Deployment

Deploy to Vercel:

```bash
pnpm build
vercel --prod
```
