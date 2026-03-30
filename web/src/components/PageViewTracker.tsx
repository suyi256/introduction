"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) {
      return;
    }

    const key = `tracked:${pathname}`;
    if (typeof window !== "undefined" && window.sessionStorage.getItem(key) === "1") {
      return;
    }

    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(key, "1");
    }

    void fetch("/api/analytics", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ path: pathname }),
    });
  }, [pathname]);

  return null;
}
