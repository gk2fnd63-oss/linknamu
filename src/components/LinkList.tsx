"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 빈 객체라 모든 카드가 0회로 보입니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
    fetch("/api/clicks", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d?.counts) return;
        // 응답이 오기 전에 누른 클릭이 사라지지 않도록 서버 값에 더합니다.
        setCounts((prev) => {
          const next: Record<string, number> = { ...d.counts };
          for (const [id, n] of Object.entries(prev)) next[id] = (next[id] ?? 0) + n;
          return next;
        });
      })
      .catch(() => {});
  }, []);

  const handleClick = (id: string) =>
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

  return (
    <ul className="mt-10 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={handleClick} />
        </li>
      ))}
    </ul>
  );
}
