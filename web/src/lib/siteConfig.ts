export type Contact = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  description: string;
  techStack: string[];
  repositoryUrl: string;
  demoUrl: string;
  imageUrl: string;
};

export const profile = {
  name: "你的名字",
  title: "全栈开发工程师",
  bio: "我专注于构建高性能、可维护的 Web 应用，持续分享学习与实践经验。",
  avatarUrl: "/avatar-placeholder.svg",
};

export const contacts: Contact[] = [
  { label: "Email", href: "mailto:you@example.com" },
  { label: "GitHub", href: "https://github.com/yourname" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yourname" },
];

export const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Supabase",
];

export const projects: Project[] = [
  {
    name: "个人品牌官网",
    description: "支持个人介绍、技能展示、项目集、博客与留言互动的一体化站点。",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
    repositoryUrl: "https://github.com/vercel/next.js/tree/canary/examples/blog-starter",
    demoUrl: "https://nextjs.org/showcase",
    imageUrl: "/projects/portfolio-site.svg",
  },
  {
    name: "学习数据仪表盘",
    description: "可视化展示学习进度、课程完成率与知识图谱的分析平台。",
    techStack: ["React", "TypeScript", "ECharts", "Node.js"],
    repositoryUrl: "https://github.com/recharts/recharts",
    demoUrl: "https://recharts.org/en-US/examples",
    imageUrl: "/projects/learning-dashboard.svg",
  },
  {
    name: "团队消息中心",
    description: "提供留言、通知聚合与回复协作能力，支持实时状态与权限控制。",
    techStack: ["Next.js", "Supabase", "PostgreSQL", "WebSocket"],
    repositoryUrl: "https://github.com/supabase/supabase",
    demoUrl: "https://supabase.com/dashboard",
    imageUrl: "/projects/message-center.svg",
  },
];
