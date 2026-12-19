import { profile } from "@/data/portfolio";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="shell flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/blog" className="text-sm text-muted hover:text-accent">
            Blog
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted hover:text-accent"
          >
            LinkedIn
          </a>
          <span className="font-mono text-xs text-muted">
            Built with Next.js
          </span>
        </div>
      </div>
    </footer>
  );
}
