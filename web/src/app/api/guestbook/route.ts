import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServerClient } from "@/lib/supabaseServer";

type GuestbookEntry = {
  id: string;
  nickname: string;
  message: string;
  createdAt: string;
};

const requestSchema = z.object({
  nickname: z.string().trim().min(2).max(30),
  email: z.string().trim().email().max(120),
  message: z.string().trim().min(5).max(500),
  website: z.string().trim().max(0),
});

const recentRequestMap = new Map<string, number>();
const fallbackEntries: GuestbookEntry[] = [];

function getClientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  return headers.get("x-real-ip") ?? "unknown";
}

async function getEntriesFromSupabase() {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("guestbook_entries")
    .select("id,nickname,message,created_at")
    .order("created_at", { ascending: false })
    .limit(30);

  if (error) {
    console.error("GET查询错误:", error); // 仅加日志
    return null;
  }

  return data.map((item) => ({
    id: item.id,
    nickname: item.nickname,
    message: item.message,
    createdAt: item.created_at,
  }));
}

export async function GET() {
  const supabaseEntries = await getEntriesFromSupabase();
  if (supabaseEntries) {
    return NextResponse.json({ entries: supabaseEntries, source: "supabase" });
  }
  return NextResponse.json({ entries: fallbackEntries, source: "memory" });
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const now = Date.now();
  const lastRequestTime = recentRequestMap.get(ip) ?? 0;

  if (now - lastRequestTime < 15000) {
    return NextResponse.json({ error: "提交过于频繁，请稍后再试。" }, { status: 429 });
  }

  const payload = await request.json();
  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "表单校验失败，请检查输入内容。" }, { status: 400 });
  }

  recentRequestMap.set(ip, now);
  const { nickname, email, message } = parsed.data;
  const supabase = getSupabaseServerClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("guestbook_entries")
      .insert({ nickname, email, message })
      .select("id,nickname,message,created_at")
      .single();

    // ✅ 关键：打印真实数据库错误（只加了这一行！）
    if (error) {
      console.error("【提交留言失败】真实原因：", error);
      return NextResponse.json({ error: "留言提交失败，请稍后重试。" }, { status: 500 });
    }

    return NextResponse.json({
      entry: {
        id: data.id,
        nickname: data.nickname,
        message: data.message,
        createdAt: data.created_at,
      },
      source: "supabase",
    });
  }

  const entry: GuestbookEntry = {
    id: crypto.randomUUID(),
    nickname,
    message,
    createdAt: new Date().toISOString(),
  };

  fallbackEntries.unshift(entry);
  if (fallbackEntries.length > 30) {
    fallbackEntries.pop();
  }

  return NextResponse.json({ entry, source: "memory" });
}