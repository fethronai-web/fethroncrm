import { Alert02Icon, CheckmarkCircle02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import type { Block } from "@/content/blog";
import { Icon } from "@/components/ui/Icon";

/** Long-form typography + visual blocks for blog articles. */
export function ArticleBlocks({ blocks }: { blocks: Block[] }) {
  return <div className="article">{blocks.map((b, i) => <BlockView key={i} block={b} />)}</div>;
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p className="mt-5 text-[1.075rem] leading-[1.85] font-medium text-ink-2">{block.text}</p>;

    case "h2":
      return (
        <h2 id={block.id} className="mt-16 scroll-mt-28 text-[1.85rem] leading-tight md:text-[2.1rem]">
          <span className="mb-3 block h-1 w-10 rounded-pill bg-lime-400" aria-hidden />
          {block.text}
        </h2>
      );

    case "h3":
      return <h3 className="mt-9 text-xl">{block.text}</h3>;

    case "list":
      return (
        <ul className="mt-5 grid gap-3">
          {block.items.map((i) => (
            <li key={i} className="flex gap-3 text-[1.05rem] leading-relaxed font-medium text-ink-2">
              <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-forest-600" /> {i}
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="relative mt-7 grid gap-5 before:absolute before:top-4 before:bottom-4 before:left-[19px] before:w-px before:bg-line">
          {block.items.map((s, i) => (
            <li key={s.title} className="relative flex gap-5">
              <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-forest-700 font-display font-semibold text-white shadow-[0_0_0_6px_var(--color-surface)]">{i + 1}</span>
              <div className="pt-1.5">
                <p className="font-display text-lg font-semibold">{s.title}</p>
                <p className="mt-1.5 text-[1.02rem] leading-relaxed font-medium text-ink-2">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "checklist":
      return (
        <div className="mt-7 rounded-[22px] bg-forest-50 p-6 md:p-7">
          <ul className="grid gap-3">
            {block.items.map((i) => (
              <li key={i} className="flex items-start gap-3 font-semibold text-forest-900">
                <Icon icon={CheckmarkCircle02Icon} size={20} className="mt-0.5 shrink-0 text-forest-600" /> {i}
              </li>
            ))}
          </ul>
        </div>
      );

    case "tip":
      return (
        <aside className="mt-7 flex gap-3 rounded-[20px] bg-forest-50 p-5">
          <Icon icon={InformationCircleIcon} size={21} className="mt-0.5 shrink-0 text-forest-700" />
          <p className="text-[1rem] leading-relaxed font-semibold text-forest-900">{block.text}</p>
        </aside>
      );

    case "warn":
      return (
        <aside className="mt-7 flex gap-3 rounded-[20px] bg-butter-100 p-5">
          <Icon icon={Alert02Icon} size={21} className="mt-0.5 shrink-0 text-butter-800" />
          <p className="text-[1rem] leading-relaxed font-semibold text-butter-800">{block.text}</p>
        </aside>
      );

    case "quote":
      // Rendered as a WhatsApp-style message: most quotes in our guides are message templates.
      return (
        <figure className="mt-6 rounded-[22px] bg-[#efe9dd] p-4 md:p-5">
          {block.by && <figcaption className="mb-2 text-xs font-extrabold tracking-wide text-ink-3 uppercase">{block.by}</figcaption>}
          <blockquote className="max-w-[92%] rounded-2xl rounded-tl-sm bg-[#e7f3dd] px-4 py-3 text-[1rem] leading-relaxed font-semibold text-ink shadow-[0_1px_0_rgb(0_0_0/0.06)]">
            {block.text}
            <span className="mt-1 block text-right text-[0.7rem] font-bold text-sky-700">✓✓</span>
          </blockquote>
        </figure>
      );

    case "table":
      return (
        <figure className="mt-7">
          <div className="overflow-x-auto rounded-[20px] shadow-[0_0_0_1px_var(--color-line)]">
            <table className="w-full min-w-[520px] text-left text-[0.97rem]">
              <thead className="bg-forest-700 text-white">
                <tr>{block.head.map((h, i) => <th key={i} className="px-5 py-3.5 font-display font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="bg-surface">
                {block.rows.map((r, i) => (
                  <tr key={i} className="border-t border-line even:bg-cloud/60">
                    {r.map((c, j) => <td key={j} className={j === 0 ? "px-5 py-3.5 font-bold text-ink" : "px-5 py-3.5 font-medium text-ink-2"}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && <figcaption className="mt-2.5 text-sm font-semibold text-ink-3">{block.caption}</figcaption>}
        </figure>
      );

    case "stats":
      return (
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {block.items.map((s) => (
            <div key={s.label} className="rounded-[20px] bg-forest-700 p-5 text-white">
              <p className="font-display text-3xl font-semibold tracking-tight">{s.value}</p>
              <p className="mt-2 text-sm leading-snug font-semibold text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      );

    case "timeline":
      return (
        <ol className="mt-7 grid gap-0">
          {block.items.map((t, i) => (
            <li key={t.when} className="relative grid grid-cols-[auto_1fr] gap-5 pb-7 last:pb-0">
              <div className="flex flex-col items-center">
                <span className="grid size-4 place-items-center rounded-full bg-lime-400 ring-4 ring-lime-100" />
                {i < block.items.length - 1 && <span className="mt-1 w-px flex-1 bg-line" />}
              </div>
              <div className="-mt-1">
                <span className="inline-block rounded-pill bg-mist px-2.5 py-0.5 text-xs font-extrabold text-ink-2">{t.when}</span>
                <p className="mt-2 font-display text-lg font-semibold">{t.title}</p>
                <p className="mt-1 text-[1rem] leading-relaxed font-medium text-ink-2">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "image":
      return (
        <figure className="mt-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[22px]">
            <Image src={block.src} alt={block.alt} fill placeholder="blur" sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
          </div>
          {block.caption && <figcaption className="mt-2.5 text-sm font-semibold text-ink-3">{block.caption}</figcaption>}
        </figure>
      );
  }
}
