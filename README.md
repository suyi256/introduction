使用指南

改个人信息/技能/项目 ：编辑 siteConfig.ts

改首页结构与区块顺序 ：编辑 page.tsx

新增博客文章 ：在 src/content/blog 新建 xxx.mdx

博客列表与搜索逻辑 ：见 BlogListWithSearch.tsx 和 blog/page.tsx

留言板接口 ：见 guestbook route.ts

访问统计接口 ：见 analytics route.ts

页面访问上报组件 ：见 PageViewTracker.tsx

访问统计面板 UI ：见 VisitorStatsPanel.tsx 日常管理流程

本地开发：

npm run dev
发布前检查：

npm run lint
npm run build
npm run test
npm run test:e2e
生产发布（当前项目）：

npx vercel deploy --prod --yes Supabase 管理要点
当前依赖环境变量：

NEXT_PUBLIC_SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
统计/留言出现 source: "memory" 时，表示没连上 Supabase（会回退内存存储，重启后丢失）。

你刚刚展示过 SUPABASE_SERVICE_ROLE_KEY 明文，建议立即在 Supabase 控制台轮换该 key，并同步更新 Vercel 环境变量后重新部署。
