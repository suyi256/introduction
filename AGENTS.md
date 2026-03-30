# 开发规范文档 (AGENTS.md)

## 1. 编程准则 (Coding Principles)

### 1.1 核心准则 (Core Principles)
- **KISS (Keep It Simple, Stupid)**: 优先选择简单直观的代码，避免过度设计。
- **DRY (Don't Repeat Yourself)**: 避免重复代码，将通用逻辑抽离为 `lib/` 下的工具函数或自定义 Hooks。
- **Modern React**: 
  - 优先使用 React Server Components (RSC) 进行数据获取。
  - 仅在需要交互、状态或浏览器 API 时使用 `use client`。
- **TypeScript**: 
  - 严格使用类型定义，尽量避免 `any`。
  - 优先利用 Contentlayer 自动生成的类型。

### 1.2 目录规范 (Folder Structure)
- `src/app`: 路由和页面入口。
- `src/components`: UI 组件。
- `src/lib`: 无副作用的工具函数 (utils, supabase-client)。
- `src/hooks`: 自定义 React Hooks。
- `src/content`: Markdown/MDX 文件存放处。

---

## 2. 命名规范 (Naming Conventions)

### 2.1 文件与目录 (Files & Directories)
- **组件目录/文件**: `PascalCase` (例如: `Header.tsx`, `ProjectCard.tsx`)。
- **工具/Hooks**: `camelCase` (例如: `useLocalStorage.ts`, `formatDate.ts`)。
- **常量/配置**: `SCREAMING_SNAKE_CASE` (例如: `SITE_CONFIG.ts`)。

### 2.2 变量与函数 (Variables & Functions)
- **状态/变量**: `camelCase`。
- **事件处理函数**: 以 `handle` 为前缀 (例如: `handleButtonClick`)。
- **布尔值**: 以 `is`, `has`, `should` 为前缀 (例如: `isLoading`, `hasError`)。

---

## 3. 样式规范 (Styling)

### 3.1 Tailwind CSS
- **类名排序**: 按照布局 -> 间距 -> 字体 -> 背景 -> 其他的顺序组织类名（推荐使用 `prettier-plugin-tailwindcss` 自动排序）。
- **组件化**: 如果同一组类名被重复使用 3 次以上，考虑将其抽象为 React 组件或 Tailwind 的 `@apply` 规则（优先选 React 组件）。
- **响应式优先**: 先写手机端样式，再通过 `md:`, `lg:` 等断点覆盖。

---

## 4. 提交规范 (Git Commit)

使用 [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) 规范：
- `feat`: 新功能。
- `fix`: 修复 Bug。
- `docs`: 仅文档改动。
- `style`: 样式改动（不影响逻辑）。
- `refactor`: 重构（非新增功能或 Bug 修复）。
- `chore`: 构建过程或辅助工具变动。

---

## 5. 开发流程 (Workflow)

1. **分支管理**: 
   - `main`: 生产分支，始终保持可部署状态。
   - `feature/*`: 功能开发分支。
2. **代码审查**: 每次提交前自查是否符合本规范。
3. **验证**: 确保 `npm run build` 能够成功执行，无 TypeScript 错误。

## 6. 设计要求 (Design Requirements)
- 深色主题（背景 #0a0a0a，文字 #ffffff）
- 使用渐变色作为强调色
- 添加平滑的滚动动画
- 确保移动端适配

## 7. 开发环境
- 操作系统：Windows 11
- 终端：PowerShell
- 请使用windows兼容的命令