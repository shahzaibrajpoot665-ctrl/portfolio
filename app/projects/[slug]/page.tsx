import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { category, projects, projectPath } from "../../data";
import { pageMeta, person, Schema, absolute } from "../../seo";
import { Preview } from "../../ui/gallery";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await getProject(props);
  return pageMeta(p.title + " — Shahzaib Ali", p.summary, projectPath(p));
}
export default function Study({ params }: Props) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}

function ProjectSkeleton() {
  return (
    <main id="main" className="wrap case-page" aria-busy="true">
      <div className="case-nav">
        <Link href="/#projects">
          <ArrowLeft size={18} /> All projects
        </Link>
        <small role="status">Loading project…</small>
      </div>
      <div className="case-story" aria-hidden="true">
        <div className="space-y-6">
          <div className="h-3 w-1/3 bg-white/15" />
          <div className="h-28 rounded-md bg-white/10" />
          <div className="h-12 w-4/5 rounded-md bg-white/5" />
        </div>
        <div className="aspect-[1.42] rounded-md bg-white/5" />
      </div>
    </main>
  );
}

async function ProjectDetails(props: Props) {
  const p = await getProject(props);
  const index = projects.indexOf(p),
    next = projects[(index + 1) % projects.length];
  return (
    <main
      id="main"
      className={
        "wrap case-page " +
        (index === 0 ? "flagship" : index % 2 ? "split" : "reverse")
      }
    >
      <Schema
        value={{
          "@type": "CreativeWork",
          name: p.title,
          description: p.summary,
          creator: person,
          url: absolute(projectPath(p)),
          genre: p.field,
        }}
      />
      <div className="case-nav">
        <Link href="/#projects">
          <ArrowLeft size={18} /> All projects
        </Link>
        <small>
          0{index + 1} / 0{projects.length}
        </small>
      </div>
      <div className="case-story">
        <div className="case-intro">
          <p className="kicker">{p.field}</p>
          <h1>
            {p.title}
            <em>.</em>
          </h1>
          <p className="lead">{p.summary}</p>
        </div>
        <Preview project={p} />
        <div className="notes">
          <dl>
            <dt>Scope</dt>
            <dd>{category(p)}</dd>
            <dt>Role</dt>
            <dd>
              {p.platforms.length === 2
                ? "App & Web Developer"
                : p.platforms[0] + " Developer"}
            </dd>
            {p.stack && (
              <>
                <dt>Technology</dt>
                <dd>{p.stack.join(", ")}</dd>
              </>
            )}
          </dl>
          <div>
            <h2>Development</h2>
            <p className="body-copy">{p.approach}</p>
            <h2>Design concept</h2>
            <p className="body-copy">{p.concept}</p>
            <p className="disclaimer">
              The interface and diagram are illustrative concepts. They show a
              possible design and how the parts relate.
            </p>
            {p.live && <a href={p.live}>Visit website</a>}
            {p.source && <a href={p.source}>Source code</a>}
          </div>
        </div>
      </div>
      <Link className="next-case" href={projectPath(next)}>
        <small>Next project</small>
        <span>
          {next.title}
          <ArrowUpRight />
        </span>
      </Link>
    </main>
  );
}
