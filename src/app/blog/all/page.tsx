import PostArchive from "@/components/blog/post-archive";
import Footer from "@/components/site/footer";
import Navbar from "@/components/site/navbar";
import { posts } from "@/data/portfolio";
import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export const metadata: Metadata = {
  title: "All Articles | Affif Chowdhury",
  description:
    "Every post, filterable by topic: web development, databases, performance and the engineering behind my projects.",
  alternates: { canonical: "/blog/all" },
};

export default function BlogArchive() {
  return (
    <div className="relative z-10 min-h-screen">
      <Navbar />
      <main className="pt-32 sm:pt-36">
        <div className="shell">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <FiArrowLeft className="h-4 w-4" /> Blog
          </Link>

          <p className="eyebrow mt-8">Archive</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            All articles
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
            Filter by topic to find what you&apos;re after.
          </p>

          <PostArchive posts={posts} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
