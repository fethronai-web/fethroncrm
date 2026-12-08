import { ArrowLeft01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMark } from "@/components/brand/BrandMark";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaButton } from "@/components/ui/CtaButton";
import { HeroIntro } from "@/components/ui/HeroIntro";
import { Icon } from "@/components/ui/Icon";
import { TocSpy } from "@/components/ui/TocSpy";
import { TreeBranch } from "@/components/ui/TreeBranch";
import { type Block, formatPostDate, POSTS, postBySlug } from "@/content/blog";
import { breadcrumbLd, ORG_ID } from "@/lib/seo";
import { site } from "@/lib/site";
import { ArticleBlocks } from "@/sections/blog/ArticleBlocks";
import { ReadingProgress } from "@/sections/blog/ReadingProgress";
import { ShareButtons } from "@/sections/blog/ShareButtons";
import { PostCard } from "@/sections/BlogList";
import { CtaFooter } from "@/sections/CtaFooter";
import { Navbar } from "@/sections/Navbar";

export const dynamicParams = false;
export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", images: [p.cover.src], publishedTime: p.date, authors: [p.author] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();
  const url = `${site.url}/blog/${post.slug}`;
  const toc = post.blocks.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  const related = POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: `${site.url}${post.cover.src}`,
    author: { "@type": "Organization", name: post.author, url: site.url },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: url,
    articleSection: post.category,
    wordCount: post.blocks.reduce((n, b) => n + JSON.stringify(b).split(" ").length, 0),
  };

  return (
    <main>
      <ReadingProgress />
      <Navbar variant="solid" />

      <HeroIntro as="header" className="container-x pt-10 text-center md:pt-14">
        <Link data-hero href="/blog" className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-3 hover:text-ink">
          <Icon icon={ArrowLeft01Icon} size={16} /> All guides
        </Link>
        <p data-hero className="mt-6"><span className="rounded-pill bg-forest-50 px-3 py-1 text-xs font-extrabold tracking-wide text-forest-700 uppercase">{post.category}</span></p>
        <h1 data-hero className="mx-auto mt-5 max-w-4xl text-[2.2rem] leading-[1.08] sm:text-5xl md:text-[3.4rem]">{post.title}</h1>
        <p data-hero className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed font-semibold text-ink-3">{post.excerpt}</p>
        <div data-hero className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-bold text-ink-3">
          <span className="flex items-center gap-2 text-ink"><span className="grid size-8 place-items-center rounded-full bg-forest-50"><BrandMark size={18} /></span>{post.author}</span>
          <span>{formatPostDate(post.date)}</span>
          <span>{post.readMins} min read</span>
        </div>
        <div data-hero className="relative mx-auto mt-10 aspect-[16/8] max-w-6xl overflow-hidden rounded-[28px]">
          <Image src={post.cover} alt={post.title} fill preload placeholder="blur" sizes="(min-width: 1200px) 1150px, 100vw" className="object-cover" />
        </div>
      </HeroIntro>

      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 pt-14 pb-20 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        {/* Sticky table of contents (desktop) */}
        <aside className="hidden lg:block">
          <nav aria-label="In this article" className="sticky top-28">
            <p className="text-xs font-extrabold tracking-wide text-ink-3 uppercase">In this guide</p>
            <ol id="article-toc" className="tree mt-4 ml-1 grid">
              {toc.map((h, i) => (
                <li key={h.id} style={{ "--i": i } as React.CSSProperties}>
                  <TreeBranch />
                  <a href={`#${h.id}`} className="block rounded-xl px-2.5 py-1.5 text-[0.92rem] leading-snug font-semibold text-ink-3 transition-colors hover:bg-mist hover:text-ink">{h.text}</a>
                </li>
              ))}
            </ol>
            <TocSpy listId="article-toc" />
            <div className="mt-8">
              <p className="mb-3 text-xs font-extrabold tracking-wide text-ink-3 uppercase">Share</p>
              <ShareButtons url={url} title={post.title} />
            </div>
          </nav>
        </aside>

        <article className="mx-auto w-full max-w-[740px] lg:mx-0">
          {/* Key takeaways */}
          <div className="rounded-[24px] bg-forest-700 p-6 text-white md:p-8">
            <p className="text-xs font-extrabold tracking-wide text-lime-300 uppercase">Key takeaways</p>
            <ul className="mt-4 grid gap-3">
              {post.takeaways.map((t) => (
                <li key={t} className="flex gap-3 text-[1.02rem] leading-relaxed font-semibold">
                  <Icon icon={CheckmarkCircle02Icon} size={20} className="mt-0.5 shrink-0 text-lime-300" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile TOC */}
          {toc.length > 1 && (
            <details className="mt-6 rounded-[20px] bg-surface p-5 shadow-[0_0_0_1px_var(--color-line)] lg:hidden">
              <summary className="cursor-pointer font-display font-semibold">In this guide ({toc.length} sections)</summary>
              <ol className="mt-3 grid gap-2">
                {toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className="font-semibold text-ink-2">{h.text}</a></li>)}
              </ol>
            </details>
          )}

          <ArticleBlocks blocks={post.blocks} />

          {post.sources && post.sources.length > 0 && (
            <section aria-labelledby="sources" className="mt-16 border-t border-line pt-8">
              <h2 id="sources" className="text-xl">Sources</h2>
              <ol className="mt-4 grid list-decimal gap-2 pl-5 text-[0.95rem] font-semibold text-ink-2 marker:text-ink-3">
                {post.sources.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-forest-700">{s.label}</a></li>
                ))}
              </ol>
            </section>
          )}

          {/* Author */}
          <div className="mt-12 flex items-start gap-4 rounded-[24px] bg-surface p-6 shadow-[0_0_0_1px_var(--color-line)]">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-forest-50"><BrandMark size={26} /></span>
            <div>
              <p className="font-display text-lg font-semibold">{post.author}</p>
              <p className="mt-1 text-[0.95rem] font-semibold text-ink-3">We build Fethron CRM for growing schools across India. Our guides are written from conversations with school owners, principals and admission teams, and reviewed for accuracy against public sources.</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 lg:hidden">
            <p className="text-sm font-bold text-ink-3">Share this guide</p>
            <ShareButtons url={url} title={post.title} />
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[24px] bg-[linear-gradient(135deg,#e6eedc,#dbe8ee)] p-7 md:flex-row md:items-center">
            <div>
              <p className="font-display text-xl font-semibold">Put this guide into practice</p>
              <p className="text-sm font-semibold text-ink-3">Fethron CRM: 14-day free trial, no card needed.</p>
            </div>
            <CtaButton href={`${site.crmUrl}/admissions`} size="sm">Start free trial</CtaButton>
          </div>
        </article>
      </div>

      <section className="container-x pb-24">
        <h2 className="text-3xl">Keep reading</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {related.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
      <CtaFooter />
      <JsonLd data={[articleLd, breadcrumbLd([{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])]} />
    </main>
  );
}
