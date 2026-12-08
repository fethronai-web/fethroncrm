import { Logo } from "./Logo";

/** Full-screen loader for app boot / sign-in only. Inside pages we use skeletons, never this. */
export function BootLoader({ label = "Setting up your school…" }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="fixed inset-0 grid place-items-center bg-cloud">
      <div className="grid justify-items-center gap-4">
        <Logo size={36} animated />
        <p className="text-sm font-semibold text-ink-3">{label}</p>
      </div>
    </div>
  );
}
