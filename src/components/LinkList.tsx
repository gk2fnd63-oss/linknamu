"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    fetch("/api/clicks")
      .then((r) => r.json())
      .then((d) => d.enabled && setCounts(d.counts))
      .catch(() => {});
  }, []);

  return (
    <ul className="mt-10 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts ? counts[link.id] ?? 0 : undefined} />
        </li>
      ))}
    </ul>
  );
}
