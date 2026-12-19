import Footer from "@/components/site/footer";
import Navbar from "@/components/site/navbar";
import { blogIntro, posts } from "@/data/portfolio";
import type { Metadata } from "next";
import { CoverArt, hueFor } from "@/components/portfolio/ui";
import Link from "next/link";
import { FiArrowUpRight, FiCalendar, FiClock, FiFileText } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Blog & Notes | Affif Chowdhury",
  description: blogIntro,
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <div className="relative z-10 min-h-screen">
      <Navbar />
      <main className="pt-32 sm:pt-36">
        <div className="shell">
          <p className="eyebrow">Blog &amp; notes</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Research, systems &amp; things I learn
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
            {blogIntro}
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="eyebrow">Latest articles</span>
              <span className="font-mono text-sm text-accent">
                {posts.length}
              </span>
            </div>
            <Link
              href="/blog/all"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              View all <FiArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 space-y-4 pb-20">
            {posts.slice(0, 4).map((post) => (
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
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
