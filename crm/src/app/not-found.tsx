import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-cloud px-6">
      <div className="card grid max-w-md justify-items-center gap-4 p-10 text-center">
        <Logo size={26} />
        <h1 className="text-3xl font-bold">This page took a day off</h1>
        <p className="font-semibold text-ink-3">The link may be old or mistyped. Let's get you back.</p>
        <Link href="/admissions" className="btn btn-primary btn-md">Go to Admissions</Link>
      </div>
    </main>
  );
}
