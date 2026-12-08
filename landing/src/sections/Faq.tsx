import { PlusSignIcon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { FEATURED_FAQ, type FaqItem } from "@/content/faq";
import { Icon } from "@/components/ui/Icon";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line">
      {items.map((f) => (
        <details key={f.q} className="faq group py-5">
          <summary className="flex items-center justify-between gap-6 font-display text-lg font-semibold">
            {f.q}
            <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-forest-700 text-white">
              <Icon icon={PlusSignIcon} size={17} strokeWidth={2.2} />
            </span>
          </summary>
          <p className="mt-3 max-w-2xl font-semibold text-ink-3">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Faq({ items = FEATURED_FAQ, title = "All you need to know" }: { items?: FaqItem[]; title?: string }) {
  return (
    <section id="faq" className="container-x scroll-mt-24 pb-24">
      <div className="text-center">
        <span className="eyebrow">FAQ</span>
        <h2 className="mt-5 text-4xl md:text-5xl">{title}</h2>
      </div>
      <div className="mx-auto mt-10 max-w-3xl">
        <FaqList items={items} />
        <p className="mt-8 text-center font-semibold text-ink-3">
          More questions? <Link href="/faq" className="text-forest-700 underline underline-offset-4">See all FAQs</Link> or <Link href="/contact" className="text-forest-700 underline underline-offset-4">talk to us</Link>.
        </p>
      </div>
    </section>
  );
}
