import PostActions from "@/components/blog/post-actions";
import Footer from "@/components/site/footer";
import Navbar from "@/components/site/navbar";
import { posts, profile } from "@/data/portfolio";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

type Params = { slug: string };

/** Pre-render every post at build time. */
export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

const anchor = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Post not found" };

  return {
    title: `${post.title} | ${profile.name}`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="relative z-10 min-h-screen">
      <Navbar />
      <main className="pt-32 sm:pt-36">
        <article className="shell max-w-3xl pb-20">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <FiArrowLeft className="h-4 w-4" /> All posts
          </Link>

          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="font-medium text-ink">{profile.name}</span>
            <span aria-hidden>·</span>
            <span>{post.date}</span>
            <span aria-hidden>·</span>
            <span>{post.readingTime}</span>
          </div>

          <div className="mt-6">
            <PostActions title={post.title} />
          </div>

          <nav
            aria-label="In this article"
            className="card mt-10 p-6"
          >
            <p className="eyebrow">
              In this article · {post.sections.length} sections
            </p>
            <ol className="mt-4 space-y-2">
              {post.sections.map((section, index) => (
                <li key={section.heading} className="flex gap-3 text-sm">
                  <span className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <a
                    href={`#${anchor(section.heading)}`}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 space-y-10">
            {post.sections.map((section) => (
              <section
                key={section.heading}
                id={anchor(section.heading)}
                className="section-anchor"
              >
                <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-base leading-8 text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-16 border-t border-line pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              <FiArrowLeft className="h-4 w-4" /> Back to all posts
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
