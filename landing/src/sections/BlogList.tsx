"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BLOG_CATEGORIES, formatPostDate, type Post } from "@/content/blog";
import { cx } from "@/lib/cx";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="tile group block overflow-hidden p-2">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
        <Image src={post.cover} alt={post.title} fill placeholder="blur" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
        <span className="absolute top-3 left-3 rounded-pill bg-surface/95 px-2.5 py-1 text-xs font-extrabold text-ink-2">{post.category}</span>
      </div>
      <div className="px-4 pt-4 pb-5">
        <p className="text-xs font-bold text-ink-3">{formatPostDate(post.date)} · {post.readMins} min read</p>
        <h3 className="mt-2 text-xl leading-snug">{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-[0.93rem] font-semibold text-ink-3">{post.excerpt}</p>
      </div>
    </Link>
  );
}

export function BlogList({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<(typeof BLOG_CATEGORIES)[number]>("All");
  const shown = posts.filter((p) => cat === "All" || p.category === cat);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Blog categories">
        {BLOG_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={cx("h-10 rounded-pill px-4 text-sm font-bold transition-colors duration-200", cat === c ? "bg-forest-700 text-white" : "bg-surface text-ink-2 shadow-[0_0_0_1px_var(--color-line)] hover:bg-mist")}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
      {shown.length === 0 && <p className="mt-8 font-semibold text-ink-3">No posts in this category yet.</p>}
    </>
  );
}
