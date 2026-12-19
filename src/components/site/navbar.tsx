"use client";

import { profile } from "@/data/portfolio";
import { isLive } from "@/lib/links";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { useActiveSection } from "./motion";
import ThemeToggle from "./theme-toggle";

/**
 * Anchors are absolute (/#about) so this same navbar works on /blog pages,
 * where a bare #about would do nothing.
 */
const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Research", href: "/#research" },
  { label: "Experience", href: "/#experience" },
  { label: "Activities", href: "/#extracurricular" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection();

  /** "/#projects" -> "projects"; non-anchor links never match. */
  const sectionOf = (href: string) =>
    href.startsWith("/#") ? href.slice(2) : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4">
      <div className="shell">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between gap-4 rounded-full border border-line px-3 py-2 transition-all duration-300 ${
            scrolled
              ? "bg-surface/90 shadow-lg backdrop-blur-xl"
              : "bg-surface/60 backdrop-blur-md"
          }`}
        >
          <Link href="/" className="pl-3 text-sm font-bold tracking-tight text-ink">
            {profile.name.split(" ")[0]}
            <span className="text-accent">.</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const current =
                sectionOf(link.href) !== null &&
                sectionOf(link.href) === activeSection;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "true" : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-sm transition-colors hover:text-accent ${
                    current
                      ? "bg-accent-soft text-accent"
                      : "text-muted hover:bg-accent-soft"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {isLive(profile.resumeLink) && (
              <a
                href={profile.resumeLink}
                className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-85 sm:inline-flex"
              >
                Resume <FiDownload className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            >
              {open ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="card mt-2 p-2 lg:hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-sm text-muted transition-colors hover:bg-accent-soft hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
              {isLive(profile.resumeLink) && (
                <a
                  href={profile.resumeLink}
                  onClick={() => setOpen(false)}
                  className="mt-1 flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-canvas"
                >
                  Resume <FiDownload className="h-3.5 w-3.5" />
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
