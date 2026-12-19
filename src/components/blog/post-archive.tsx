"use client";

import type { Post } from "@/data/portfolio";
import { CoverArt, hueFor } from "@/components/portfolio/ui";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FiCalendar, FiClock, FiFileText, FiX } from "react-icons/fi";

export default function PostArchive({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState<string | null>(null);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) =>
      b[1] === a[1] ? a[0].localeCompare(b[0]) : b[1] - a[1],
    );
  }, [posts]);

  const shown = active
    ? posts.filter((post) => post.tags.includes(active))
    : posts;

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActive(null)}
          aria-pressed={active === null}
          className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
            active === null
              ? "border-accent bg-accent-soft text-accent"
              : "border-line text-muted hover:border-accent hover:text-accent"
          }`}
        >
          All <span className="font-mono">{posts.length}</span>
        </button>

        {tags.map(([tag, count]) => {
          const selected = active === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActive(selected ? null : tag)}
              aria-pressed={selected}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                selected
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-line text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {tag} <span className="font-mono opacity-70">{count}</span>
              {selected && <FiX className="h-3 w-3" />}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {active ? (
          <>
            Showing <span className="font-mono text-accent">{shown.length}</span>{" "}
            {shown.length === 1 ? "post" : "posts"} tagged{" "}
            <span className="font-medium text-ink">{active}</span>
          </>
        ) : (
          <>
            <span className="font-mono text-accent">{posts.length}</span> posts in
            total
          </>
        )}
      </p>

      <div className="mt-6 space-y-4 pb-20">
        {shown.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="card group flex gap-5 overflow-hidden p-5 transition-colors hover:border-accent sm:p-6"
          >
            <CoverArt
              Icon={FiFileText}
              hue={hueFor(post.tags[0] ?? post.title)}
              className="hidden h-28 w-40 shrink-0 sm:flex"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <FiCalendar className="h-3 w-3" /> {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiClock className="h-3 w-3" /> {post.readingTime}
                </span>
              </div>
              <h2 className="mt-2 text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                {post.title}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">
                {post.excerpt}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`tag ${tag === active ? "border-accent text-accent" : ""}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}

        {shown.length === 0 && (
          <p className="card p-8 text-sm text-muted">
            No posts tagged {active} yet.
          </p>
        )}
      </div>
    </>
  );
}
