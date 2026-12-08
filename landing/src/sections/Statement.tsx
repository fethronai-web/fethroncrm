import { Reveal } from "@/components/ui/Reveal";

export function Statement() {
  return (
    <section className="container-x pt-28 pb-20 md:pt-36 md:pb-28">
      <Reveal as="p" className="mx-auto max-w-4xl text-center font-display text-[1.75rem] font-medium leading-[1.25] tracking-[-0.025em] md:text-[2.6rem]">
        <span className="text-ink">Schools juggle four vendors for software, admissions, a website and ads. </span>
        <span className="text-ink/35">Fethron CRM brings them into one calm workspace, so every enquiry becomes a conversation, and every conversation a filled seat.</span>
      </Reveal>
    </section>
  );
}
