import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { skills, profile, projects } from "../data";
import { pageMeta } from "../seo";
import { Print } from "../ui/controls";
export const metadata = pageMeta(
  "Resume — Shahzaib Ali",
  "Shahzaib Ali’s professional experience, technical skills, projects and education.",
  "/resume",
);
export default function Resume() {
  return (
    <main id="main" className="wrap resume">
      <div className="case-nav">
        <Link href="/">
          <ArrowLeft size={18} /> Portfolio
        </Link>
        <Print />
      </div>
      <article>
        <h1>{profile.name}</h1>
        <p>
          {profile.role} · {profile.location} ·{" "}
          <a href={"mailto:" + profile.email}>{profile.email}</a>
        </p>
        <h2>Experience</h2>
        <h3>
          {profile.role} / {profile.years}
        </h3>
        <ul>
          {profile.experience.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h2>Technical skills</h2>
        {skills.map((s) => (
          <p key={s.title}>
            <strong>{s.title}</strong> — {s.tools.join(", ")}
          </p>
        ))}
        <h2>Selected projects</h2>
        {projects.map((p) => (
          <p key={p.slug}>
            <strong>{p.title}</strong> — {p.summary}
          </p>
        ))}
        <h2>Education</h2>
        {profile.education.map(([date, title, school]) => (
          <p key={date}>
            <strong>{title}</strong> — {school}, {date}
          </p>
        ))}
        <h2>Languages</h2>
        <p>{profile.languages.join(" · ")}</p>
      </article>
    </main>
  );
}
