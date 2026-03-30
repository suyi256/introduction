"use client";

import { useEffect, useMemo, useState } from "react";

type AnalyticsResponse = {
  totalViews: number;
  todayViews: number;
  last24HoursViews: number;
  source: "supabase" | "memory";
  topPages: Array<{ path: string; views: number }>;
};

export function VisitorStatsPanel() {
  const [stats, setStats] = useState<AnalyticsResponse | null>(null);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await fetch("/api/analytics", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("failed");
        }
        const data = (await response.json()) as AnalyticsResponse;
        setStats(data);
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    }

    void loadStats();
  }, []);

  const metricCards = useMemo(
    () => [
      { label: "总访问量", value: stats?.totalViews ?? 0 },
      { label: "今日访问", value: stats?.todayViews ?? 0 },
      { label: "近 24 小时", value: stats?.last24HoursViews ?? 0 },
    ],
    [stats],
  );

  if (status === "error") {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 text-sm text-zinc-300">
        访问统计暂时不可用，请稍后刷新重试。
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6">
      <div className="grid gap-3 md:grid-cols-3">
        {metricCards.map((metric) => (
          <div key={metric.label} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <p className="text-sm text-zinc-400">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{status === "loading" ? "--" : metric.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
        <p className="text-sm text-zinc-300">热门页面</p>
        <div className="mt-3 space-y-2 text-sm text-zinc-300">
          {status === "ready" && stats && stats.topPages.length > 0 ? (
            stats.topPages.map((item) => (
              <div key={item.path} className="flex items-center justify-between">
                <span>{item.path}</span>
                <span className="text-zinc-400">{item.views}</span>
              </div>
            ))
          ) : (
            <p className="text-zinc-500">{status === "loading" ? "正在加载..." : "暂无访问数据"}</p>
          )}
        </div>
      </div>
      <p className="mt-4 text-xs text-zinc-500">数据源：{status === "ready" ? stats?.source : "加载中"}</p>
    </div>
  );
}
