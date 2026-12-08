import { Logo } from "@/components/brand/Logo";
import { CtaButton } from "@/components/ui/CtaButton";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="grid justify-items-center gap-4">
        <Logo size={24} />
        <h1 className="mt-4 text-4xl md:text-5xl">This page wandered off</h1>
        <p className="max-w-md font-semibold text-ink-3">The link may be old or mistyped.</p>
        <CtaButton href="/">Back to home</CtaButton>
      </div>
    </main>
  );
}
