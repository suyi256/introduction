# 技术设计文档 (Technical Design Document)

## 1. 技术栈选型 (Technology Stack)

### 1.1 前端核心 (Frontend)
- **框架**: [Next.js 14+](https://nextjs.org/) (App Router)
  - 理由: 强大的 SEO 支持、内置优化、React Server Components (RSC) 提升性能。
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
  - 理由: 响应式开发效率极高，Utility-first 类名减少 CSS 体积。
- **组件库**: [shadcn/ui](https://ui.shadcn.com/) (基于 Radix UI)
  - 理由: 高度可定制，代码完全在本地，适合个人主页风格定制。
- **图标**: [Lucide React](https://lucide.dev/)

### 1.2 内容管理 (Content Management)
- **博客/项目内容**: [Contentlayer](https://contentlayer.dev/) + [MDX](https://mdxjs.com/)
  - 理由: 将 Markdown 文件转换为类型安全的 JSON 数据，开发体验极佳。

### 1.3 后端与存储 (Backend & Storage)
- **数据库/身份验证**: [Supabase](https://supabase.com/)
  - 理由: 提供 PostgreSQL 数据库、Auth 和 Edge Functions，免费额度充裕。
- **留言板**: Supabase Database (存储留言数据)。
- **访问统计**: [Umami](https://umami.is/) (开源、隐私友好) 或 [Vercel Analytics](https://vercel.com/analytics)。

### 1.4 部署与基础设施 (Infrastructure)
- **托管平台**: [Vercel](https://vercel.com/)
- **域名管理**: Vercel DNS 或自定义。

---

## 2. 架构设计 (Architecture)

### 2.1 目录结构 (Folder Structure)
```text
/
├── src/
│   ├── app/                # Next.js App Router (页面与路由)
│   ├── components/         # 可复用组件 (atoms, molecules, organisms)
│   ├── content/            # 博客文章与项目数据的 Markdown/MDX 文件
│   ├── lib/                # 工具函数、配置、Supabase Client
│   ├── hooks/              # 自定义 React Hooks
│   ├── styles/             # 全局样式
│   └── types/              # TypeScript 类型定义
├── public/                 # 静态资源 (头像、截图)
├── contentlayer.config.ts  # Contentlayer 配置文件
└── tailwind.config.ts      # Tailwind 配置文件
```

### 2.2 数据流设计 (Data Flow)
1. **静态内容 (博客/项目)**:
   - `content/*.mdx` -> `Contentlayer` -> `TypeScript Types` -> `Next.js RSC (Server Components)`。
2. **动态内容 (留言/统计)**:
   - `Client Component` -> `Next.js API Routes / Server Actions` -> `Supabase`。

---

## 3. 关键模块实现 (Key Modules)

### 3.1 响应式布局 (Responsive Layout)
- 使用 Tailwind 的断点 (sm, md, lg, xl) 进行适配。
- 实现一个通用的 `Container` 组件，控制最大宽度和水平边距。
- 导航栏在移动端自动转换为汉堡菜单。

### 3.2 博客系统
- **渲染**: 使用 `next-mdx-remote` 或 `Contentlayer` 提供的渲染器。
- **代码高亮**: 使用 `rehype-pretty-code` 或 `shiki`。
- **目录 (TOC)**: 通过解析 MDX 的标题层级自动生成。

### 3.3 留言板
- **表单**: 使用 `react-hook-form` + `zod` 进行校验。
- **防止灌水**: 集成 `Cloudflare Turnstile` 或 Supabase 的 Rate Limiting。

---

## 4. 性能与安全 (Performance & Security)

- **图片优化**: 使用 `next/image` 进行自动格式转换和懒加载。
- **字体优化**: 使用 `next/font` 加载 Google Fonts 或本地字体。
- **安全**:
  - Supabase 开启 RLS (Row Level Security) 保护留言数据。
  - 隐藏敏感 API Key，通过环境变量管理。
