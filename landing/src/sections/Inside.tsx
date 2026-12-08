import { Reveal } from "@/components/ui/Reveal";
import { ProductPreview } from "./ProductPreview";

export function Inside() {
  return (
    <section className="container-x pb-24">
      <div className="text-center">
        <span className="eyebrow">Inside Fethron</span>
        <h2 className="mx-auto mt-5 max-w-2xl text-4xl md:text-5xl">See every enquiry the moment it arrives</h2>
        <p className="mx-auto mt-4 max-w-xl font-semibold text-ink-3">Who enquired, from where, and what happens next, on one clean screen.</p>
      </div>
      <Reveal className="mt-12">
        <ProductPreview />
      </Reveal>
    </section>
  );
}
