"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkIcon from "./LinkIcon";

type Props = {
  link: LinkItem;
  /** DB를 쓸 수 없으면 undefined → 클릭 수를 표시하지 않습니다. */
  initialCount?: number;
};

export default function LinkCard({ link, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);

  const handleClick = () => {
    // 페이지를 떠나도 요청이 전송되도록 sendBeacon 사용
    const body = JSON.stringify({ id: link.id });
    const sent =
      typeof navigator !== "undefined" &&
      navigator.sendBeacon?.("/api/click", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
    setCount((c) => (c === undefined ? c : c + 1));
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="group flex w-full items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-3 pr-4 transition duration-200 hover:border-zinc-300 hover:shadow-[0_6px_20px_-8px_rgba(0,0,0,0.15)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 active:scale-[0.99] dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors group-hover:bg-emerald-50 group-hover:text-emerald-600 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:bg-emerald-500/10 dark:group-hover:text-emerald-400">
        <LinkIcon name={link.icon} />
      </span>
      <span className="min-w-0 flex-1 truncate text-[15px] font-medium">{link.title}</span>
      {count !== undefined && (
        <span
          className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs tabular-nums text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
          title="클릭 수"
        >
          {count.toLocaleString()}
        </span>
      )}
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 text-zinc-300 transition group-hover:translate-x-0.5 group-hover:text-zinc-500 dark:text-zinc-600 dark:group-hover:text-zinc-400"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </a>
  );
}
