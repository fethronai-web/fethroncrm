"use client";

import { Copy01Icon, Linkedin01Icon, NewTwitterIcon, Tick02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { label: "Share on WhatsApp", icon: WhatsappIcon, href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
    { label: "Share on LinkedIn", icon: Linkedin01Icon, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "Share on X", icon: NewTwitterIcon, href: `https://x.com/intent/tweet?text=${enc(title)}&url=${enc(url)}` },
  ];
  return (
    <div className="flex items-center gap-2">
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} className="grid size-10 place-items-center rounded-full bg-surface text-ink-2 shadow-[0_0_0_1px_var(--color-line)] transition-colors hover:bg-forest-700 hover:text-white">
          <Icon icon={l.icon} size={18} />
        </a>
      ))}
      <button
        type="button"
        aria-label="Copy link"
        onClick={() => {
          void navigator.clipboard?.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }}
        className="grid size-10 place-items-center rounded-full bg-surface text-ink-2 shadow-[0_0_0_1px_var(--color-line)] transition-colors hover:bg-forest-700 hover:text-white"
      >
        <Icon icon={copied ? Tick02Icon : Copy01Icon} size={18} />
      </button>
    </div>
  );
}
