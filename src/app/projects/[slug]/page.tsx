import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Rise } from "@/components/Rise";
import { getProject, projects, repoUrl } from "@/data/projects";
import { forecast } from "@/sky/weather";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <main>
      <section className="hero hero--project" data-weather={p.slug} key={p.slug}>
        <h1 data-enter><Rise text={p.title} /></h1>
        <div className="hero__foot">
          <p>{p.summary}</p>
          <div className="actions">
            <a className="pill" href={repoUrl(p.repo)} target="_blank" rel="noreferrer">Read the code</a>
            {p.demo && <a className="pill pill--clear" href={p.demo.href} target="_blank" rel="noreferrer">{p.demo.label}</a>}
          </div>
        </div>
      </section>

      <article className="sheet" data-cover data-ink>
        <dl className="facts">
          <div><dt>{p.kind}</dt><dd>{p.year}</dd></div>
          <div><dt>My role</dt><dd>{p.role}</dd></div>
          <div><dt>Status</dt><dd>{p.status.label}</dd></div>
        </dl>

        {p.image && (
          <figure>
            <Image src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt} sizes="(max-width: 1200px) 94vw, 1100px" />
            <figcaption>{p.image.caption}</figcaption>
          </figure>
        )}

        <section className="part">
          <h2>The problem</h2>
          <div><p className="part__big">{p.problem}</p><p>{p.overview}</p></div>
        </section>
        <section className="part">
          <h2>What I built</h2>
          <ul>{p.contribution.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
        <section className="part">
          <h2>How it works</h2>
          <div>
            <p className="part__big">{p.architecture.caption}</p>
            <ol className="flow">
              {p.architecture.steps.map((s) => (
                <li key={s.label}>
                  <h3>{s.label}</h3>
                  <div><p>{s.detail}</p><p className="quiet">{s.tools.join(", ")}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="part">
          <h2>Decisions</h2>
          <div className="choices">{p.decisions.map((d) => <div key={d.title}><h3>{d.title}</h3><p>{d.body}</p></div>)}</div>
        </section>
        <section className="part">
          <h2>Trade-offs</h2>
          <ul>{p.tradeoffs.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        <section className="part">
          <h2>Where it stands</h2>
          <div>
            <ul>{p.state.shipped.map((s) => <li key={s}>{s}</li>)}</ul>
            {p.state.open && <><h3 className="part__open">Still open</h3><ul>{p.state.open.map((s) => <li key={s}>{s}</li>)}</ul></>}
          </div>
        </section>
      </article>

      <section className="project project--next" data-weather={next.slug}>
        <div className="project__view" data-enter>
          <h2><Link href={`/projects/${next.slug}`}><Rise text={next.title} /></Link></h2>
          <p className="project__forecast">{forecast[next.slug]}</p>
          <div className="project__foot">
            <p>{next.summary}</p>
            <Link className="pill" href={`/projects/${next.slug}`}>Next project</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
