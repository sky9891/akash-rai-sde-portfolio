import Image from "next/image";
import {
  achievements,
  experience,
  profile,
  projects,
  skills,
  stats,
} from "@/lib/profile";
import { Section } from "@/components/Section";

const nav = ["About", "Work", "Experience", "Skills", "Contact"];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="fixed inset-0 -z-10 grid-bg opacity-80" />
      <div className="fixed left-1/2 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#top"
            className="font-mono text-sm font-semibold text-white"
          >
            akash.dev
          </a>

          <div className="hidden items-center gap-6 md:flex">
            {nav.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-slate-400 transition hover:text-emerald-300"
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-emerald-400/30 px-4 py-2 text-sm font-medium text-emerald-300 hover:bg-emerald-400/10"
          >
            Hire Me
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="top"
        className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-20 md:grid-cols-[1.1fr_.9fr] md:pt-28"
      >
        <div className="animate-fadeUp">
          <div className="mb-6 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
            {profile.role} · IIT Guwahati
          </div>

          <h1 className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
            {profile.tagline}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {profile.headline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#work"
              className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300"
            >
              View Projects
            </a>

            <a
              href={profile.github}
              target="_blank"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-white transition hover:border-emerald-300/60"
            >
              GitHub Profile
            </a>
          </div>
        </div>

        <aside className="animate-float rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-glow backdrop-blur">
          <div className="flex flex-col items-center text-center">
            <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-emerald-400/30 shadow-xl">
              <Image
                src="/profile.jpeg"
                alt="Akash Rai"
                fill
                className="object-cover"
                priority
              />
            </div>

            <h2 className="mt-5 text-3xl font-bold text-white">
              {profile.name}
            </h2>

            <p className="mt-2 text-emerald-300">
              {profile.classification.primaryRole}
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Backend • Full Stack • Systems Development
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <p className="text-2xl font-semibold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>

      {/* ABOUT */}
      <Section
        id="about"
        eyebrow="Read & Classify"
        title="Junior software engineer with strong backend and full-stack development capabilities."
      >
        <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
              Primary Role
            </p>

            <h3 className="mt-3 text-3xl font-semibold text-white">
              {profile.classification.primaryRole}
            </h3>

            <p className="mt-4 text-slate-300">
              {profile.classification.reasoning}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {profile.classification.strengths.map((strength) => (
              <div
                key={strength}
                className="card-hover rounded-2xl border border-white/10 bg-slate-900/70 p-5 hover:border-emerald-300/40"
              >
                <p className="font-semibold capitalize text-white">
                  {strength}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section
        id="work"
        eyebrow="Featured Work"
        title="Projects demonstrating architecture, scalability, and engineering depth."
      >
        <div className="grid gap-6">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="card-hover rounded-3xl border border-white/10 bg-white/[0.04] p-6 hover:border-emerald-300/40 md:p-8"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="font-mono text-sm text-emerald-300">
                    0{index + 1} · {project.type}
                  </p>

                  <h3 className="mt-2 text-3xl font-semibold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 max-w-3xl text-slate-300">
                    {project.summary}
                  </p>
                </div>

                <a
                  href={project.href}
                  className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:border-emerald-300"
                >
                  Repository
                </a>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-3">
                {project.impact.map((item) => (
                  <p
                    key={item}
                    className="rounded-2xl bg-slate-950/70 p-4 text-sm text-slate-300"
                  >
                    {item}
                  </p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section
        id="experience"
        eyebrow="Experience"
        title="Building systems, APIs, and scalable backend services."
      >
        <div className="space-y-5">
          {experience.map((job) => (
            <div
              key={job.company}
              className="rounded-3xl border border-white/10 bg-slate-900/70 p-6"
            >
              <div className="flex flex-col justify-between gap-2 md:flex-row">
                <div>
                  <h3 className="text-2xl font-semibold text-white">
                    {job.role}
                  </h3>

                  <p className="text-emerald-300">{job.company}</p>
                </div>

                <p className="text-sm text-slate-400">{job.period}</p>
              </div>

              <ul className="mt-6 grid gap-3 md:grid-cols-3">
                {job.bullets.map((b) => (
                  <li
                    key={b}
                    className="rounded-2xl bg-white/[0.03] p-4 text-sm leading-6 text-slate-300"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* SKILLS */}
      <Section
        id="skills"
        eyebrow="Tech Stack"
        title="Tools and technologies used to build modern software."
      >
        <div className="grid gap-4 md:grid-cols-5">
          {skills.map((bucket) => (
            <div
              key={bucket.group}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"
            >
              <h3 className="font-semibold text-white">{bucket.group}</h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {bucket.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h3 className="text-xl font-semibold text-white">Achievements</h3>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {achievements.map((item) => (
              <p
                key={item}
                className="rounded-2xl bg-white/[0.03] p-4 text-sm text-slate-300"
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section
        id="contact"
        eyebrow="Contact"
        title="Let's build impactful products together."
      >
        <div className="rounded-3xl border border-emerald-300/20 bg-emerald-400/10 p-8">
          <p className="max-w-3xl text-lg text-slate-200">
            Open to Software Development Engineer roles, backend engineering,
            full-stack development, and product-focused teams.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950"
            >
              Email Me
            </a>

            <a
              href={profile.linkedin}
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white"
            >
              LinkedIn
            </a>

            <a
              href={profile.github}
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}