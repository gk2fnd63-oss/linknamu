"use client";

import type { LinkItem } from "@/data/profile";

type Props = { link: LinkItem; count?: number };

export default function LinkCard({ link, count }: Props) {
  const recordClick = () => {
    // sendBeacon은 페이지 이동 중에도 요청이 끊기지 않습니다.
    const body = JSON.stringify({ id: link.id });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
    } else {
      fetch("/api/clicks", { method: "POST", body, keepalive: true });
    }
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      className="flex w-full items-center justify-between rounded-2xl border border-gray-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
    >
      <span>{link.title}</span>
      {count !== undefined && (
        <span className="text-xs text-gray-500 dark:text-gray-400">{count}회</span>
      )}
    </a>
  );
}
