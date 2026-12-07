"use client";

import type { LinkItem } from "@/data/profile";

type Props = { link: LinkItem };

function recordClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // 새 탭으로 이동해도 요청이 유실되지 않도록 sendBeacon 우선 사용
  const sent =
    typeof navigator.sendBeacon === "function" &&
    navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
  if (!sent) {
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  }
}

export default function LinkCard({ link }: Props) {
  return (
    <li>
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => recordClick(link.id)}
        className="block w-full rounded-2xl border-2 border-neutral-900 bg-white px-5 py-4 text-center font-semibold transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 active:translate-y-0 dark:border-neutral-200 dark:bg-neutral-900"
      >
        {link.title}
      </a>
    </li>
  );
}
