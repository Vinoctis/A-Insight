# 进度日志

## 会话 1 — 2026-05-16

### 已完成
- **阶段1**: Monorepo 脚手架
  - pnpm + Turborepo 初始化
  - Next.js 16 (App Router) 脚手架
  - shadcn/ui 初始化 (19 个组件: button, card, dialog, sheet, tabs, badge, tooltip, skeleton, dropdown-menu, context-menu, table, separator, input, label, scroll-area, textarea, input-group, command, sidebar)
  - Python FastAPI 项目 (apps/data-service)
  - concurrently 配置

- **阶段2**: 类型定义 + 数据库 + 产业链模板
  - TypeScript 类型定义 (industry.ts, company.ts)
  - Drizzle schema (WAL 模式, 4 张表)
  - 3 个产业链 JSON 模板 (锂电池/光伏/半导体)
  - AI 服务抽象层 (Strategy 模式)
  - Stock data client (Python 服务代理)

- **阶段3**: UI Shell + 暗色主题
  - neon 配色主题 (globals.css)
  - 系统字体栈 (Inter/JetBrains Mono)
  - AppSidebar + Topbar 布局
  - GlowBorder + DataCard 共享组件
  - 主题常量 (TIER_COLORS / TREND_COLORS)

- **阶段4**: 产业链可视化 (核心)
  - ReactFlow 产业链 DAG 图 (chain-graph.tsx)
  - 自定义节点 (chain-node.tsx, 按 tier 配色)
  - 自定义边 (chain-edge.tsx, 动画虚线)
  - 环节详情面板 (segment-panel.tsx, Sheet 滑出)
  - 利润分布图 (profit-distribution.tsx, Recharts)
  - 关键指标卡片 (key-variables.tsx)
  - 产业链详情页 (/industries/[id])
  - 公司列表表格

- **阶段5**: Python Data Service
  - FastAPI 应用骨架 + CORS
  - AKShare 客户端封装 (metrics, revenue, search)
  - 缓存层 (TTL 区分盘中/盘后)
  - Stock/Health 路由
  - Dockerfile

### 页面路由
- `/` — Dashboard (产业卡片概览)
- `/industries` — 产业列表 + 添加
- `/industries/[id]` — 产业链可视化 (ReactFlow + Tabs)
- `/industries/[id]/companies/[symbol]` — 公司详情
- `/search` — 公司搜索

### 构建验证
- `next build` ✅ TypeScript 通过, 6 个路由全部生成
- `dev server` ✅ http://localhost:3000 返回 200

### 遇到的问题
| 问题 | 解决 |
|------|------|
| pnpm install 因 build scripts 权限中断 | `pnpm approve-builds` |
| 新版 shadcn Button 不支持 asChild | 改用 Link + inline className |
| 新版 SidebarMenuButton 用 render prop 非 asChild | 改用 `render={<Link />}` |
| Google Fonts 无法访问 | 改用系统字体栈 |
| web 目录残留 pnpm-workspace.yaml 导致警告 | 删除 |

### 待完成
- 阶段6: BFF API 路由 + 联调
- 阶段7: 公司详情页 (实时数据)
- 阶段8: 数据备份/导出
- 阶段9: 润色 + 刷新策略
