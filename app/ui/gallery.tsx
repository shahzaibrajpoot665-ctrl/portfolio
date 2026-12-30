"use client";
import Link from "next/link";
import { useId, useState } from "react";
import {
  ArrowUpRight,
  Layers,
  Monitor,
  Smartphone,
  Network,
  Box,
  Workflow,
  Server,
  UserRound,
  BookOpen,
} from "lucide-react";
import { projects, category, projectPath, type Project } from "../data";
import { Mockup } from "./mockup";
export function Preview({ project: p }: { project: Project }) {
  const viewGroup = useId();
  const symbols =
    p.slug === "language"
      ? [Monitor, BookOpen, Smartphone]
      : p.slug === "shopping"
        ? [Monitor, Network, Server]
        : p.platforms[0] === "Mobile"
          ? [UserRound, Smartphone, Workflow]
          : [UserRound, Monitor, Server];
  return (
    <figure className={"preview " + p.slug}>
      <div className="switch" role="radiogroup" aria-label={p.title + " view"}>
        <label>
          <input type="radio" name={viewGroup} value="product" defaultChecked />
          <Box size={15} />
          Product
        </label>
        <label>
          <input type="radio" name={viewGroup} value="blueprint" />
          <Layers size={15} />
          Blueprint
        </label>
      </div>
      <div className="scene" aria-hidden="true">
        <Mockup slug={p.slug} />
      </div>
      <div className="plan">
        <div className="flow">
          {p.layers.map((name, i) => {
            const Icon = symbols[i];
            return (
              <div key={name}>
                <Icon strokeWidth={1.45} />
                {name}
                {i < 2 && (
                  <svg
                    className="wire"
                    viewBox="0 0 100 2"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 1H100"
                      stroke="currentColor"
                      strokeDasharray="6 4"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
        <p>{p.blueprint}</p>
      </div>
      <figcaption aria-live="polite">
        <span className="product-caption">
          Concept UI
          <span className="sr-only"> · {p.concept}</span>
        </span>
        <span className="plan-caption">Conceptual structure</span>
      </figcaption>
    </figure>
  );
}
const filters = ["All", "Web", "Mobile"] as const;
export function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter(
    (p) => filter === "All" || p.platforms.includes(filter),
  );
  return (
    <>
      <div className="gallery-head">
        <h3 className="display">
          Blueprint to Product<em>.</em>
        </h3>
        <div role="group" aria-label="Filter projects" className="filters">
          {filters.map((f) => (
            <button
              key={f}
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
            >
              {f === "All" ? f : f + " Applications"}
            </button>
          ))}
        </div>
      </div>
      <span role="status" className="sr-only">
        {visible.length} projects
      </span>
      <div key={filter} className="gallery">
        {visible.map((p, i) => (
          <article key={p.slug} className={i === 0 ? "feature" : "project"}>
            <Preview project={p} />
            <div className="project-copy">
              <small>
                0{projects.indexOf(p) + 1} / {category(p)}{" "}
                {p.stack?.includes("Flutter") && " · Flutter"}
              </small>
              <h4>
                <Link href={projectPath(p)}>
                  {p.title}
                  <ArrowUpRight />
                </Link>
              </h4>
              <p className="body-copy">{p.summary}</p>
              <Link
                href={projectPath(p)}
                className="case-link"
                aria-label={"View case study for " + p.title}
              >
                View case study <ArrowUpRight size={17} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
