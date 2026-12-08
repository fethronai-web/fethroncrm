import { SparklesIcon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { Icon } from "./Icon";

/** Unbuilt modules get a real page (never a 404 or a blank screen). */
export function ComingSoon({ title, phase }: { title: string; phase: string }) {
  return (
    <div className="grid gap-6">
      <header>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="font-semibold text-ink-3">Part of the {phase} rollout.</p>
      </header>
      <div className="card grid justify-items-center gap-3 px-6 py-16 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-forest-50 text-forest-700">
          <Icon icon={SparklesIcon} size={24} />
        </span>
        <h2 className="text-xl font-bold">{title} is on its way</h2>
        <p className="max-w-sm text-sm font-semibold text-ink-3">We're building this module next. Admissions is ready to use today.</p>
        <Link href="/admissions" className="btn btn-soft btn-sm mt-1">Open Admissions</Link>
      </div>
    </div>
  );
}
