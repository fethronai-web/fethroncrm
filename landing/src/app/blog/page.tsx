import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatPostDate, POSTS } from "@/content/blog";
import { BlogList } from "@/sections/BlogList";
import { CtaFooter } from "@/sections/CtaFooter";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";

export const metadata: Metadata = { alternates: { canonical: "/blog" },
  title: "Blog",
  description: "Practical guides for school owners and principals: admissions, Facebook ads, fee collection, DPDP and APAAR compliance.",
};

export default function BlogPage() {
  const [featured, ...rest] = POSTS;
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero
        eyebrow="Blog"
        title={<>Guides for growing <span className="text-forest-700">schools</span></>}
        subtitle="Practical, no-fluff advice on admissions, marketing, fees and compliance, written for school owners and principals."
      />
      <section className="container-x pt-12 pb-24">
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="tile group grid overflow-hidden p-2 md:grid-cols-[1.25fr_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] md:aspect-auto md:min-h-[360px]">
              <Image src={featured.cover} alt="" fill preload placeholder="blur" sizes="(min-width: 768px) 60vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="text-xs font-extrabold tracking-wide text-forest-700 uppercase">Featured · {featured.category}</p>
              <h2 className="mt-3 text-3xl leading-tight md:text-4xl">{featured.title}</h2>
              <p className="mt-3 font-semibold text-ink-3">{featured.excerpt}</p>
              <p className="mt-5 text-sm font-bold text-ink-3">{formatPostDate(featured.date)} · {featured.readMins} min read · {featured.author}</p>
            </div>
          </Link>
        )}
        <div className="mt-16">
          <h2 className="mb-6 text-3xl">Latest articles</h2>
          <BlogList posts={rest} />
        </div>
      </section>
      <CtaFooter />
    </main>
  );
}
