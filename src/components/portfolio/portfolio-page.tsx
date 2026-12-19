"use client";

import {
  about,
  education,
  experiences,
  extracurriculars,
  openTo,
  posts,
  profile,
  projects,
  research,
  skillGroups,
  tagline,
} from "@/data/portfolio";
import { isLive } from "@/lib/links";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaGithub, FaJava, FaLinkedin } from "react-icons/fa";
import type { IconType } from "react-icons";
import {
  FiArrowUpRight,
  FiAward,
  FiBarChart2,
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiCheck,
  FiChevronDown,
  FiClock,
  FiCode,
  FiCpu,
  FiDatabase,
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiFolder,
  FiGlobe,
  FiLayout,
  FiMail,
  FiMapPin,
  FiServer,
  FiTarget,
  FiTool,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import {
  SiC,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import profilePhoto from "../../../public/profile.jpg";
import { CountUp, GrowRule } from "../site/motion";
import {
  CoverArt,
  IconTile,
  MetaChip,
  ProjectVisual,
  TechPill,
  hueFor,
} from "./ui";
import Footer from "../site/footer";
import Navbar from "../site/navbar";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  { ssr: false },
);

const fadeUp = {
  hidden: { y: 24 },
  visible: { y: 0 },
};

/** Marks placeholder content so nothing invented ships by accident. */
function SampleBadge() {
  return (
    <span className="tag border-dashed">Sample content - replace</span>
  );
}

const techIcons = [
  { label: "C", Icon: SiC },
  { label: "C++", Icon: SiCplusplus },
  { label: "Java", Icon: FaJava },
  { label: "Python", Icon: SiPython },
  { label: "JavaScript", Icon: SiJavascript },
  { label: "TypeScript", Icon: SiTypescript },
  { label: "React", Icon: SiReact },
  { label: "Next.js", Icon: SiNextdotjs },
  { label: "Node.js", Icon: SiNodedotjs },
  { label: "MongoDB", Icon: SiMongodb },
  { label: "MySQL", Icon: SiMysql },
  { label: "Git", Icon: SiGit },
  { label: "GitHub", Icon: SiGithub },
  { label: "Vercel", Icon: SiVercel },
];

/** Per-category icon + hue for the skills grid. */
const skillMeta: Record<string, { Icon: IconType; hue: string }> = {
  Languages: { Icon: FiCode, hue: "#8B5CF6" },
  Frontend: { Icon: FiLayout, hue: "#0EA5E9" },
  Backend: { Icon: FiServer, hue: "#10B981" },
  Database: { Icon: FiDatabase, hue: "#F59E0B" },
  Tools: { Icon: FiTool, hue: "#F43F5E" },
  "CS Fundamentals": { Icon: FiBookOpen, hue: "#6366F1" },
  "Currently Learning": { Icon: FiTrendingUp, hue: "#14B8A6" },
};

/** Best-guess icon for a project or activity, by what its name suggests. */
function iconFor(title: string, fallback: IconType = FiCode): IconType {
  const t = title.toLowerCase();
  if (t.includes("portfolio") || t.includes("website")) return FiGlobe;
  if (t.includes("dashboard") || t.includes("activity")) return FiBarChart2;
  if (t.includes("ai") || t.includes("assistant")) return FiCpu;
  if (t.includes("student") || t.includes("management")) return FiUsers;
  if (t.includes("hackathon") || t.includes("contest")) return FiAward;
  if (t.includes("workshop") || t.includes("club")) return FiUsers;
  if (t.includes("open source") || t.includes("contribution")) return FiCode;
  return fallback;
}

const techCount = skillGroups.reduce((sum, g) => sum + g.items.length, 0);
const gradYear = education.duration.split("-").pop()?.trim() ?? "";

/* ------------------------------------------------------------------ */

function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
}: {
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm text-accent">{index}</span>
        <GrowRule className="h-px w-10 bg-accent" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {lead && <p className="mt-3 text-base leading-7 text-muted">{lead}</p>}
    </div>
  );
}

function Section({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="section-anchor py-16 sm:py-20"
    >
      <div className="shell">{children}</div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */

function LocalTime() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setNow(
        new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "Asia/Dhaka",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!now) return null;
  return (
    <span className="font-mono text-xs text-muted">
      {profile.location} · {now} GMT+6
    </span>
  );
}

function Stat({
  value,
  label,
  countTo,
}: {
  value: string;
  label: string;
  /** When set, the number tallies up on load instead of appearing flat. */
  countTo?: number;
}) {
  return (
    <div className="flex flex-col">
      <span className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {countTo !== undefined ? <CountUp value={countTo} /> : value}
      </span>
      <span className="eyebrow mt-1">{label}</span>
    </div>
  );
}

function Hero() {
  return (
    <section
      className="section-anchor pb-16 pt-32 sm:pt-36"
      aria-labelledby="hero-heading"
    >
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <span className="chip">
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-accent" />
              Available for internships
            </span>

            <h1 id="hero-heading" className="display mt-6 text-ink">
              {profile.name.split(" ").map((word) => (
                <span key={word} className="block">
                  {word}
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-xl text-xl font-medium text-ink sm:text-2xl">
              {tagline}
            </p>
            <p className="mt-2 text-sm text-muted">{profile.title}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition-opacity hover:opacity-85"
              >
                View Selected Work <FiArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Get in Touch
              </a>
              {isLive(profile.resumeLink) && (
                <a
                  href={profile.resumeLink}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Download CV <FiDownload className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
              <Stat
                value={String(projects.length)}
                countTo={projects.length}
                label="Projects built"
              />
              <Stat value={String(techCount)} countTo={techCount} label="Technologies" />
              <Stat value={gradYear} label="Graduating" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                LinkedIn
              </a>
              <span className="h-3 w-px bg-line" />
              <LocalTime />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:mx-0">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-frame" />
            <div className="card relative overflow-hidden p-3">
              <Image
                src={profilePhoto}
                alt={`Portrait of ${profile.name}`}
                priority
                sizes="(max-width: 1024px) 384px, 420px"
                placeholder="blur"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <div className="flex items-center justify-between px-2 py-3">
                <span className="eyebrow">{profile.university}</span>
                <span className="font-mono text-xs text-accent">
                  {education.duration}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Two copies so the track can loop seamlessly; the second is hidden
            from assistive tech so the list isn't announced twice. */}
        <div className="marquee mt-16">
          <div className="marquee-track">
            {[...techIcons, ...techIcons].map(({ label, Icon }, index) => {
              const duplicate = index >= techIcons.length;
              return (
                <span
                  key={`${label}-${index}`}
                  role={duplicate ? undefined : "img"}
                  aria-label={duplicate ? undefined : label}
                  aria-hidden={duplicate || undefined}
                  title={label}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

/** Reveal uses position only - never opacity - so nothing ships invisible. */
const aboutStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
} as const;

const aboutItem = {
  hidden: { y: 18 },
  visible: { y: 0, transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] } },
} as const;

function AboutSection() {
  const startedYear = education.duration.split("-")[0]?.trim() ?? "";

  const facts = [
    { Icon: FiMapPin, label: "Based in", value: profile.location },
    { Icon: FiBookOpen, label: "Studying at", value: profile.university },
    { Icon: FiBriefcase, label: "Status", value: "Open to internships" },
    { Icon: FiMail, label: "Reach me", value: profile.email },
  ];

  const highlights = [
    { Icon: FiFolder, value: String(projects.length), label: "Projects" },
    { Icon: FiCode, value: String(techCount), label: "Technologies" },
    { Icon: FiCalendar, value: startedYear, label: "Started CSE" },
    { Icon: FiTrendingUp, value: gradYear, label: "Graduating" },
  ];

  return (
    <Section id="about">
      <SectionHeading index="01" eyebrow="Who I am" title="About" />

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        {/* narrative */}
        <motion.div
          variants={aboutStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="card relative overflow-hidden p-8 sm:p-10"
        >
          {/* Oversized glyph as texture, not content - hidden from readers. */}
          <span
            aria-hidden
            className="pointer-events-none absolute -right-4 -top-10 select-none font-serif text-[11rem] leading-none text-accent opacity-[0.07]"
          >
            &rdquo;
          </span>

          <motion.p
            variants={aboutItem}
            className="relative text-xl font-medium leading-relaxed text-ink sm:text-2xl"
          >
            {about.lead}
          </motion.p>

          {about.body.map((paragraph) => (
            <motion.p
              key={paragraph}
              variants={aboutItem}
              className="relative mt-5 text-base leading-8 text-muted"
            >
              {paragraph}
            </motion.p>
          ))}

          {about.quote && (
            <motion.blockquote
              variants={aboutItem}
              className="relative mt-8 border-l-2 border-accent pl-5"
            >
              <p className="text-lg font-medium leading-relaxed text-ink">
                {about.quote}
              </p>
            </motion.blockquote>
          )}

          <motion.div
            variants={aboutItem}
            className="relative mt-8 flex flex-wrap gap-2 border-t border-line pt-6"
          >
            {highlights.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3.5 py-1.5"
              >
                <item.Icon className="h-3.5 w-3.5 text-accent" aria-hidden />
                <span className="font-mono text-sm font-semibold text-ink">
                  {item.value}
                </span>
                <span className="text-xs text-muted">{item.label}</span>
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* at-a-glance */}
        <div className="card flex flex-col justify-center gap-5 p-8">
          {facts.map((fact) => (
            <div key={fact.label} className="flex items-start gap-3">
              <IconTile Icon={fact.Icon} hue={hueFor(fact.label)} />
              <div className="min-w-0">
                <p className="eyebrow">{fact.label}</p>
                <p className="mt-1 break-words text-sm font-medium text-ink">
                  {fact.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function FocusSection() {
  const learning =
    skillGroups.find((g) => g.title === "Currently Learning")?.items ?? [];

  const columns = [
    {
      title: "Currently learning",
      Icon: FiTrendingUp,
      hue: "#14B8A6",
      items: learning,
      marker: "arrow" as const,
    },
    {
      title: "Open to",
      Icon: FiTarget,
      hue: "#8B5CF6",
      items: openTo,
      marker: "check" as const,
    },
  ];

  return (
    <Section id="focus">
      <SectionHeading
        index="02"
        eyebrow="What I'm focused on"
        title="Current Focus"
        lead="A snapshot of what I'm learning right now and the kind of work I'm looking for."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {columns.map((column) => (
          <div key={column.title} className="card p-7">
            <div className="flex items-center gap-3">
              <IconTile Icon={column.Icon} hue={column.hue} />
              <h3 className="flex-1 text-lg font-semibold text-ink">
                {column.title}
              </h3>
              <span className="font-mono text-xs text-muted">
                {column.items.length}
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {column.items.map((item) => (
                <li
                  key={item}
                  className="group flex items-start gap-3 rounded-xl px-2 py-1.5 text-sm text-muted transition-colors hover:bg-accent-soft hover:text-ink"
                >
                  <span
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={{
                      background: `color-mix(in srgb, ${column.hue} 16%, transparent)`,
                      color: column.hue,
                    }}
                  >
                    {column.marker === "check" ? (
                      <FiCheck className="h-3 w-3" />
                    ) : (
                      <FiArrowUpRight className="h-3 w-3" />
                    )}
                  </span>
                  <span className="leading-6">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** Detail panel choreography: container fades/slides, children stagger in. */
const detailShell = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: [0.2, 0.8, 0.2, 1], staggerChildren: 0.045 },
  },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
} as const;

const detailItem = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.2, 0.8, 0.2, 1] } },
} as const;

function ProjectsSection() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  const projectHue = hueFor(project.title);
  const ProjectIcon = iconFor(project.title);

  /** Up/Down (and Left/Right) move through the list without reaching for the mouse. */
  const onKeyDown = (event: React.KeyboardEvent<HTMLOListElement>) => {
    const back = event.key === "ArrowUp" || event.key === "ArrowLeft";
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    if (!back && !forward) return;
    event.preventDefault();
    setActive((current) =>
      back
        ? (current - 1 + projects.length) % projects.length
        : (current + 1) % projects.length,
    );
  };

  return (
    <Section id="projects">
      <SectionHeading
        index="03"
        eyebrow="Selected work"
        title="Things I've built"
        lead="Select a project to read what it does, the role I had on it and what it was built with."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,23rem)_1fr]">
        {/* list */}
        <ol
          onKeyDown={onKeyDown}
          aria-label="Projects"
          className="flex max-h-[34rem] flex-col gap-2 overflow-y-auto pr-1"
        >
          {projects.map((item, index) => {
            const selected = index === active;
            const hue = hueFor(item.title);
            const Icon = iconFor(item.title);
            return (
              <li key={item.title}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-current={selected ? "true" : undefined}
                  className={`relative flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition-colors ${
                    selected
                      ? "border-transparent"
                      : "border-line bg-surface hover:-translate-y-0.5 hover:border-accent"
                  }`}
                >
                  {/* One element slides between rows instead of each row
                      toggling its own background. */}
                  {selected && (
                    <motion.span
                      layoutId="project-active"
                      aria-hidden
                      className="absolute inset-0 rounded-2xl border border-accent bg-accent-soft"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}

                  <span className="relative z-10 flex w-full items-start gap-3">
                    <IconTile Icon={Icon} hue={hue} className="mt-0.5 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-mono text-xs text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm font-semibold leading-snug text-ink">
                          {item.title}
                        </span>
                        {item.pinned && (
                          <span className="chip px-2 py-0.5 text-[0.6rem] uppercase tracking-wider">
                            Pinned
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block truncate text-xs text-muted">
                        {item.role}
                      </span>
                      {item.status && (
                        <span className="mt-1.5 flex items-center gap-1.5 text-[0.7rem] text-muted">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: hue }}
                          />
                          {item.status}
                        </span>
                      )}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* detail */}
        <article className="card relative flex flex-col overflow-hidden">
          {/* initial={false} - the first render paints at its final state, so
              nothing is invisible before hydration. Only swaps animate. */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.title}
              variants={detailShell}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col"
            >
              <motion.div variants={detailItem} className="relative">
                <ProjectVisual
                  thumbnail={project.thumbnail}
                  alt={`${project.title} screenshot`}
                  Icon={ProjectIcon}
                  hue={projectHue}
                  className="h-52 rounded-none border-0 border-b border-line sm:h-64"
                />
                <span className="absolute right-4 top-4 rounded-full bg-canvas/80 px-3 py-1 font-mono text-xs text-muted backdrop-blur">
                  {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
              </motion.div>

              <div className="p-7 sm:p-8">
                <motion.div
                  variants={detailItem}
                  className="flex flex-wrap items-center gap-2"
                >
                  {project.status && (
                    <MetaChip Icon={FiClock}>{project.status}</MetaChip>
                  )}
                  <MetaChip Icon={FiUsers}>{project.role}</MetaChip>
                  {project.pinned && (
                    <span className="chip px-2.5 py-1 text-[0.6rem] uppercase tracking-wider">
                      Pinned
                    </span>
                  )}
                </motion.div>

                <motion.h3
                  variants={detailItem}
                  className="mt-5 text-2xl font-bold tracking-tight text-ink"
                >
                  {project.title}
                </motion.h3>

                <motion.p
                  variants={detailItem}
                  className="mt-4 max-w-2xl text-base leading-7 text-muted"
                >
                  {project.description}
                </motion.p>

                <motion.div variants={detailItem} className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <TechPill key={tech} label={tech} />
                  ))}
                </motion.div>

                {(isLive(project.githubLink) || isLive(project.liveDemoLink)) && (
                  <motion.div variants={detailItem} className="mt-7 flex flex-wrap gap-3">
                    {isLive(project.githubLink) && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        <FiCode className="h-4 w-4" /> View Code
                      </a>
                    )}
                    {isLive(project.liveDemoLink) && (
                      <a
                        href={project.liveDemoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-85"
                      >
                        Live Preview <FiExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </article>
      </div>

    </Section>
  );
}

const STAGES = ["Idea", "Research", "Writing", "Review", "Published"] as const;

function ResearchSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="research">
      <SectionHeading
        index="04"
        eyebrow="Research"
        title="Research & papers"
        lead="Work in progress and where each piece currently stands. Open one for the summary and its stage."
      />
      <div className="mb-5">
        <SampleBadge />
      </div>
      <div className="card divide-y divide-line overflow-hidden">
        {research.map((paper, index) => {
          const expanded = open === index;
          const reached = STAGES.indexOf(paper.stage);
          const hue = hueFor(paper.field);
          return (
            <div key={paper.title}>
              <button
                type="button"
                onClick={() => setOpen(expanded ? null : index)}
                aria-expanded={expanded}
                className="flex w-full items-start gap-4 p-6 text-left transition-colors hover:bg-accent-soft/40"
              >
                <IconTile Icon={FiFileText} hue={hue} className="mt-0.5 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug text-ink">
                    {paper.title}
                  </span>
                  <span className="mt-1 block text-xs text-muted">
                    {paper.field}
                  </span>
                </span>
                <span className="hidden shrink-0 text-right sm:block">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
                    style={{
                      background: `color-mix(in srgb, ${hue} 14%, transparent)`,
                      color: hue,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: hue }}
                    />
                    {paper.stage}
                  </span>
                  <span className="mt-1.5 block text-xs text-muted">
                    Target: {paper.target}
                  </span>
                </span>
                <FiChevronDown
                  className={`mt-1 h-4 w-4 shrink-0 text-muted transition-transform ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expanded && (
                <div className="px-6 pb-7 sm:pl-[4.5rem]">
                  <p className="max-w-2xl text-sm leading-7 text-muted">
                    {paper.summary}
                  </p>
                  <div className="mt-6 grid grid-cols-5 gap-2">
                    {STAGES.map((stage, i) => (
                      <div key={stage}>
                        <div
                          className="h-1 rounded-full transition-colors"
                          style={{
                            background: i <= reached ? hue : "var(--line)",
                          }}
                        />
                        <span
                          className="mt-2 block text-[0.6rem] font-semibold uppercase tracking-wider"
                          style={{ color: i === reached ? hue : "var(--muted)" }}
                        >
                          {stage}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {paper.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function ExtraCurricularSection() {
  return (
    <Section id="extracurricular">
      <SectionHeading
        index="07"
        eyebrow="Beyond the coursework"
        title="ExtraCurricular"
        lead="Hackathons, contests and communities, and what I actually did in each."
      />
      <div className="mb-5">
        <SampleBadge />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {extracurriculars.map((item) => {
          const hue = hueFor(item.title);
          return (
            <article
              key={item.title}
              className="card flex flex-col overflow-hidden"
            >
              <CoverArt
                Icon={iconFor(item.title, FiAward)}
                hue={hue}
                className="h-28 rounded-none border-0 border-b border-line"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-accent">
                    {item.year}
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[0.65rem] font-semibold"
                    style={{
                      background: `color-mix(in srgb, ${hue} 14%, transparent)`,
                      color: hue,
                    }}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-3 font-semibold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-4">
                  {isLive(item.detailsLink) && (
                    <a
                      href={item.detailsLink}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent link-underline"
                    >
                      Details <FiArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {isLive(item.certificateLink) && (
                    <a
                      href={item.certificateLink}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent link-underline"
                    >
                      <FiAward className="h-3 w-3" /> Certificate
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function WritingSection() {
  return (
    <Section id="writing">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          index="10"
          eyebrow="Blog & notes"
          title="Latest writing"
          lead="Things I worked out while building, written down so I remember them."
        />
        <Link
          href="/blog"
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          View all <FiArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mb-5">
        <SampleBadge />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {posts.slice(0, 4).map((post) => {
          const hue = hueFor(post.tags[0] ?? post.title);
          return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card group flex flex-col overflow-hidden transition-colors hover:border-accent"
            >
              <CoverArt
                Icon={FiFileText}
                hue={hue}
                className="h-28 rounded-none border-0 border-b border-line"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <FiCalendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiClock className="h-3 w-3" /> {post.readingTime}
                  </span>
                </div>
                <h3 className="mt-3 font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  Read article <FiArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}

function SkillsSection() {
  return (
    <Section id="skills">
      <SectionHeading
        index="05"
        eyebrow="Tech stack"
        title="Tools I work with"
        lead={`${techCount} technologies across ${skillGroups.length} categories.`}
      />
      {/* Columns rather than a grid: cards pack tightly instead of
          stretching to the tallest card in their row. */}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {skillGroups.map((group) => {
          const meta = skillMeta[group.title] ?? {
            Icon: FiCode,
            hue: hueFor(group.title),
          };
          const learning = group.title === "Currently Learning";
          return (
            <article
              key={group.title}
              data-learning={learning || undefined}
              className="card skill-card mb-5 inline-block w-full p-6"
            >
              <div className="flex items-center gap-3">
                <IconTile Icon={meta.Icon} hue={meta.hue} />
                <h3 className="flex-1 font-semibold text-ink">{group.title}</h3>
                <span
                  className="rounded-full px-2 py-0.5 font-mono text-xs"
                  style={{
                    background: `color-mix(in srgb, ${meta.hue} 14%, transparent)`,
                    color: meta.hue,
                  }}
                >
                  {group.items.length}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <TechPill key={item} label={item} />
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function ExperienceSection() {
  return (
    <Section id="experience">
      <SectionHeading
        index="06"
        eyebrow="Experience"
        title="Where I've contributed"
      />
      <div className="space-y-5">
        {experiences.map((experience) => {
          const hue = hueFor(experience.title);
          return (
            <article key={experience.title} className="card p-7">
              <div className="flex flex-wrap items-start gap-4">
                <IconTile Icon={FiBriefcase} hue={hue} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold leading-snug text-ink">
                    {experience.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <MetaChip Icon={FiCalendar}>{experience.duration}</MetaChip>
                    <MetaChip Icon={FiCheck}>
                      {experience.points.length} highlights
                    </MetaChip>
                  </div>
                </div>
              </div>

              <ul className="rail mt-6 space-y-4">
                {experience.points.map((point) => (
                  <li key={point} className="relative text-sm leading-7 text-muted">
                    <span className="rail-dot" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function EducationSection() {
  return (
    <Section id="education">
      <SectionHeading index="08" eyebrow="Academic" title="Education" />
      <article className="card overflow-hidden">
        <div className="grid gap-0 md:grid-cols-[14rem_1fr]">
          <CoverArt
            Icon={FiBookOpen}
            hue="#6366F1"
            className="h-40 rounded-none border-0 md:h-full"
          />
          <div className="p-7 sm:p-8">
            <div className="flex items-start gap-3">
              <IconTile Icon={FiAward} hue="#6366F1" />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-semibold leading-snug text-ink">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {education.institution}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <MetaChip Icon={FiCalendar}>{education.duration}</MetaChip>
              <MetaChip Icon={FiMapPin}>{profile.location}</MetaChip>
              <MetaChip Icon={FiTrendingUp}>Graduating {gradYear}</MetaChip>
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">
              {education.details}
            </p>
          </div>
        </div>
      </article>
    </Section>
  );
}

function GitHubContributionsSection() {
  const [stats, setStats] = useState<{
    public_repos: number;
    followers: number;
  } | null>(null);
  const [scheme, setScheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const read = () =>
      setScheme(
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light",
      );
    read();
    window.addEventListener("themechange", read);
    return () => window.removeEventListener("themechange", read);
  }, []);

  useEffect(() => {
    fetch("https://api.github.com/users/Piooooooo")
      .then((r) => r.json())
      .then((d) => {
        if (!d.message) {
          setStats({
            public_repos: d.public_repos || 0,
            followers: d.followers || 0,
          });
        }
      })
      .catch(() => undefined);
  }, []);

  const cards = [
    {
      Icon: FiFolder,
      hue: "#0EA5E9",
      label: "Public repositories",
      value: stats ? String(stats.public_repos) : "--",
    },
    {
      Icon: FiUsers,
      hue: "#8B5CF6",
      label: "Followers",
      value: stats ? String(stats.followers) : "--",
    },
    {
      Icon: FiCode,
      hue: "#10B981",
      label: "Profile",
      value: "@Piooooooo",
    },
  ];

  return (
    <Section id="github">
      <SectionHeading
        index="09"
        eyebrow="Coding activity"
        title="GitHub"
        lead="A live view of my contribution activity."
      />
      <div className="card overflow-x-auto p-7">
        <div className="flex justify-center">
          <GitHubCalendar username="Piooooooo" colorScheme={scheme} />
        </div>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="card flex items-center gap-4 p-6">
            <IconTile Icon={card.Icon} hue={card.hue} />
            <div className="min-w-0">
              <p className="eyebrow">{card.label}</p>
              <p className="mt-1 truncate text-2xl font-bold text-ink">
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function ContactSection() {
  const channels = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: FiMail,
      hue: "#F43F5E",
    },
    {
      label: "GitHub",
      value: "@Piooooooo",
      href: profile.github,
      Icon: FaGithub,
      hue: "#6366F1",
    },
    {
      label: "LinkedIn",
      value: "Affif Chowdhury",
      href: profile.linkedin,
      Icon: FaLinkedin,
      hue: "#0EA5E9",
    },
  ];

  return (
    <Section id="contact">
      <SectionHeading index="11" eyebrow="Let's connect" title="Contact" />
      <div className="card overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1.2fr_1fr]">
          <div className="p-9 sm:p-12">
            <p className="max-w-xl text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
              Have a role, project or collaboration in mind? I&apos;d like to
              hear about it.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition-opacity hover:opacity-85"
            >
              <FiMail className="h-4 w-4" /> Send an email
            </a>
            <div className="mt-6 flex flex-wrap gap-2">
              <MetaChip Icon={FiMapPin}>{profile.location}</MetaChip>
              <MetaChip Icon={FiClock}>Usually replies within a day</MetaChip>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3 border-line p-7 sm:p-9 lg:border-l">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  channel.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex items-center gap-4 rounded-2xl border border-line bg-canvas p-4 transition-all hover:-translate-y-0.5 hover:border-accent"
              >
                <IconTile Icon={channel.Icon} hue={channel.hue} />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-ink">
                    {channel.label}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    {channel.value}
                  </span>
                </span>
                <FiArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default function PortfolioPage() {
  return (
    <div className="relative z-10 min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <FocusSection />
        <ProjectsSection />
        <ResearchSection />
        <SkillsSection />
        <ExperienceSection />
        <ExtraCurricularSection />
        <EducationSection />
        <GitHubContributionsSection />
        <WritingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
