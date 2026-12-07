"use client";

import type { LinkItem } from "@/data/profile";

type Props = { link: LinkItem; count: number; onClick?: (id: string) => void };

export default function LinkCard({ link, count, onClick }: Props) {
  const recordClick = () => {
    onClick?.(link.id);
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
      className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/70 bg-white/45 px-6 py-[18px] text-[15px] font-semibold shadow-[0_8px_30px_-12px_rgba(170,95,60,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-[0_12px_34px_-12px_rgba(170,95,60,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 dark:border-white/10 dark:bg-white/5 dark:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      <span aria-hidden />
      <span className="text-center">{link.title}</span>
      <span className="justify-self-end text-xs font-normal text-stone-400 dark:text-stone-500">
        {count}회
      </span>
    </a>
  );
}
