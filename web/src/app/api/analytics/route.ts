import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServerClient } from "@/lib/supabaseServer";

type ViewEntry = {
  path: string;
  createdAt: string;
};

const requestSchema = z.object({
  path: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^\/[a-zA-Z0-9\-/_[\]]*$/),
});

const fallbackViews: ViewEntry[] = [];
const recentViewMap = new Map<string, number>();

function getClientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  return headers.get("x-real-ip") ?? "unknown";
}

function getTodayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function summarizeViews(entries: ViewEntry[]) {
  const totalViews = entries.length;
  const now = Date.now();
  const todayKey = getTodayDateKey();
  const todayViews = entries.filter((entry) => entry.createdAt.slice(0, 10) === todayKey).length;
  const last24HoursViews = entries.filter((entry) => now - new Date(entry.createdAt).getTime() <= 24 * 60 * 60 * 1000).length;
  const pageCounter = new Map<string, number>();

  for (const entry of entries) {
    pageCounter.set(entry.path, (pageCounter.get(entry.path) ?? 0) + 1);
  }

  const topPages = Array.from(pageCounter.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([path, views]) => ({ path, views }));

  return {
    totalViews,
    todayViews,
    last24HoursViews,
    topPages,
  };
}

async function getViewsFromSupabase() {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase.from("page_views").select("path,created_at").order("created_at", { ascending: false }).limit(2000);

  if (error) {
    return null;
  }

  return data.map((item) => ({
    path: item.path,
    createdAt: item.created_at,
  }));
}

export async function GET() {
  const supabaseViews = await getViewsFromSupabase();
  if (supabaseViews) {
    return NextResponse.json({ ...summarizeViews(supabaseViews), source: "supabase" });
  }

  return NextResponse.json({ ...summarizeViews(fallbackViews), source: "memory" });
}

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "上报路径无效。" }, { status: 400 });
  }

  const clientIp = getClientIp(request.headers);
  const now = Date.now();
  const dedupKey = `${clientIp}:${parsed.data.path}`;
  const lastTime = recentViewMap.get(dedupKey) ?? 0;
  if (now - lastTime < 15000) {
    return NextResponse.json({ accepted: true, deduplicated: true });
  }

  recentViewMap.set(dedupKey, now);
  const supabase = getSupabaseServerClient();

  if (supabase) {
    const { error } = await supabase.from("page_views").insert({
      path: parsed.data.path,
      user_agent: request.headers.get("user-agent")?.slice(0, 500) ?? "",
    });

    if (!error) {
      return NextResponse.json({ accepted: true, source: "supabase" });
    }
  }

  fallbackViews.unshift({
    path: parsed.data.path,
    createdAt: new Date().toISOString(),
  });
  if (fallbackViews.length > 2000) {
    fallbackViews.pop();
  }

  return NextResponse.json({ accepted: true, source: "memory" });
}
