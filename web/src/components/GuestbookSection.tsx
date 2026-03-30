"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type GuestbookEntry = {
  id: string;
  nickname: string;
  message: string;
  createdAt: string;
};

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function GuestbookSection() {
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    fetch("/api/guestbook", { cache: "no-store" })
      .then((response) => response.json() as Promise<{ entries: GuestbookEntry[] }>)
      .then((data) => {
        setEntries(data.entries ?? []);
      });
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");

    const response = await fetch("/api/guestbook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nickname,
        email,
        message,
        website,
      }),
    });

    const data = (await response.json()) as { error?: string; entry?: GuestbookEntry };

    if (!response.ok) {
      setStatusMessage(data.error ?? "提交失败，请稍后重试。");
      setIsSubmitting(false);
      return;
    }

    if (data.entry) {
      setEntries((prev) => [data.entry as GuestbookEntry, ...prev].slice(0, 30));
    }
    setNickname("");
    setEmail("");
    setMessage("");
    setWebsite("");
    setStatusMessage("留言提交成功。");
    setIsSubmitting(false);
  }

  const disableSubmit = useMemo(
    () => isSubmitting || nickname.trim().length < 2 || message.trim().length < 5 || email.trim().length < 5,
    [email, isSubmitting, message, nickname],
  );

  return (
    <div className="grid gap-6 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 md:grid-cols-[1.1fr_1fr]">
      <form className="space-y-3" onSubmit={handleSubmit}>
        <input
          value={nickname}
          onChange={(event) => setNickname(event.target.value)}
          placeholder="昵称"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-fuchsia-400"
        />
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="邮箱"
          type="email"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-fuchsia-400"
        />
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="留言内容（至少 5 个字）"
          rows={5}
          className="w-full resize-none rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-fuchsia-400"
        />
        <input
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
        />
        <button
          type="submit"
          disabled={disableSubmit}
          className="inline-flex rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "提交中..." : "提交留言"}
        </button>
        {statusMessage ? <p className="text-sm text-zinc-300">{statusMessage}</p> : null}
      </form>

      <div>
        <h3 className="text-base font-semibold text-white">最新留言</h3>
        <div className="mt-3 space-y-3">
          {entries.length === 0 ? <p className="text-sm text-zinc-400">暂无留言，欢迎成为第一位留言者。</p> : null}
          {entries.map((entry) => (
            <article key={entry.id} className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-zinc-100">{entry.nickname}</p>
                <p className="text-xs text-zinc-500">{formatDateTime(entry.createdAt)}</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-zinc-300">{entry.message}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
