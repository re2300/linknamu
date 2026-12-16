"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";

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
      className="group flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:scale-[0.99] dark:border-gray-800 dark:bg-gray-900 dark:hover:border-emerald-500"
    >
      <span className="w-6 text-xl" aria-hidden>
        {link.icon}
      </span>
      <span className="flex-1 text-center font-medium">{link.title}</span>
      <span className="w-6 text-right text-xs tabular-nums text-gray-400" title="클릭 수">
        {count !== undefined ? count.toLocaleString() : "→"}
      </span>
    </a>
  );
}
