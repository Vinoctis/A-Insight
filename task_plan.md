# 任务计划：个人投资决策助手 — 产业链模块 MVP

## 目标
构建个人投资决策辅助 Web 应用，MVP 聚焦产业链梳理模块。

## 阶段

### 阶段1：Monorepo 脚手架 `status: complete`
- 初始化 pnpm workspace + Turborepo
- 创建 Next.js 应用 (apps/web)
- 初始化 shadcn/ui (暗色主题)
- 创建 Python FastAPI 项目 (apps/data-service)
- 配置 concurrently 一键启动

### 阶段2：类型定义 + 数据库 + 产业链模板 `status: complete`
- Drizzle schema (WAL 模式)
- Zod 验证 schema
- TypeScript 类型定义
- 3 个行业 JSON 模板（锂电池/光伏/半导体）

### 阶段3：UI Shell + 暗色主题 `status: complete`
- 布局框架（Sidebar + Topbar + Main）
- neon 配色主题
- 基础导航

### 阶段4：产业链可视化（核心） `status: complete`
- ReactFlow 图（静态模板数据驱动）
- 自定义节点 + 边
- 详情面板
- 利润分布图 + 关键指标卡片

### 阶段5：Python Data Service `status: complete`
- AKShare 封装
- FastAPI 路由
- 缓存层

### 阶段6：BFF API + 联调 `status: pending`
- CRUD 路由
- 代理 Python 服务
- 前后端打通

### 阶段7：公司详情页 `status: pending`
- 营收拆分、估值指标
- 公司搜索

### 阶段8：数据备份/导出 `status: pending`

### 阶段9：润色 + 刷新策略 `status: pending`

## 决策记录
| 日期 | 决策 | 原因 |
|------|------|------|
| 2026-05-16 | 前端先行，静态数据驱动 | 更早看到可视化效果 |
| 2026-05-16 | 去掉 shared-types 独立包 | 只有 web 消费 TS 类型 |

## 遇到的错误
| 错误 | 尝试次数 | 解决方案 |
|------|---------|---------|
