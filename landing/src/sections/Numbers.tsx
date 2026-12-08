import Image, { type StaticImageData } from "next/image";
import fees from "../../public/images/num-fees.jpg";
import imp from "../../public/images/num-import.jpg";
import reply from "../../public/images/num-reply.jpg";
import trial from "../../public/images/num-trial.jpg";
import { Reveal } from "@/components/ui/Reveal";

const STATS: Array<{ img: StaticImageData; value: string; label: string }> = [
  { img: fees, value: "₹1,667", label: "a month to start, billed yearly" },
  { img: trial, value: "14 days", label: "free trial with your own data, no card" },
  { img: reply, value: "60 sec", label: "WhatsApp reply to every new enquiry" },
  { img: imp, value: "₹0", label: "to move your data from Excel or an old ERP" },
];

export function Numbers() {
  return (
    <section className="container-x pb-24">
      <div className="text-center">
        <span className="eyebrow">By the numbers</span>
        <h2 className="mt-5 text-4xl md:text-5xl">Less paperwork, more admissions</h2>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:gap-4 lg:grid-cols-4">
        {STATS.map(({ img, value, label }, i) => (
          <Reveal key={value} delay={i * 70} className="tile group overflow-hidden p-1.5 md:p-2">
            <div className="relative aspect-square overflow-hidden rounded-[16px] md:aspect-[5/4] md:rounded-[18px]">
              <Image
                src={img}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
            <div className="px-2.5 pt-3 pb-4 md:px-4 md:pt-4 md:pb-5">
              <p className="font-display text-[1.6rem] font-semibold leading-none tracking-tight md:text-[2.1rem]">{value}</p>
              <p className="mt-1.5 text-[0.8rem] leading-snug font-semibold text-ink-3 md:mt-2 md:text-sm">{label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
