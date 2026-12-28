import Link from "next/link";
import { Rise } from "@/components/Rise";
import { Stars } from "@/components/Stars";
import { education, experience, formatMonth } from "@/data/experience";
import { projectNotes, projects, repoUrl } from "@/data/projects";
import { site } from "@/data/site";
import { domains } from "@/data/skills";
import { credentials } from "@/data/certifications";
import { forecast } from "@/sky/weather";

const about =
  "I have worked in infrastructure for more than five years. At NEXAH I moved production from EC2 to Kubernetes, made deployments 40% faster and cut the cloud bill by 15%. Today I am a DevOps engineer at LIONGATE, and I build OpenRisk, an open-source risk platform.";

export default function Home() {
  return (
    <main>
      <section className="hero" data-weather="dawn">
        <h1 data-enter><Rise text="Someone has to build the cloud" /></h1>
        <div className="hero__foot">
          <p>
            I&apos;m Alexandre Dembele, a DevOps and cloud security engineer in Douala, Cameroon. The summit
            ahead is Mount Cameroon. Scroll down and you will land in my city.
          </p>
          <div className="actions">
            <a className="pill" href={`mailto:${site.email}`}>Email me</a>
            <a className="pill pill--clear" href="#projects">See the projects</a>
          </div>
        </div>
      </section>

      <section className="about" data-weather="inside" data-ink>
        <div className="about__view">
          <p data-words>
            {about.split(" ").map((w, i) => <span key={i}>{w} </span>)}
          </p>
        </div>
      </section>

      <div id="projects">
        {projects.map((p) => (
          <section key={p.slug} className="project" data-weather={p.slug}>
            <div className="project__view" data-enter>
              <h2><Link href={`/projects/${p.slug}`}><Rise text={p.title} /></Link></h2>
              <p className="project__forecast">{forecast[p.slug]}</p>
              <div className="project__foot">
                <p>{p.summary}</p>
                <Link className="pill" href={`/projects/${p.slug}`} aria-label={`Read about ${p.title}`}>Read the project</Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section id="experience" className="block" data-weather="dusk">
        <h2 className="title" data-enter><Rise text="Where I have worked" /></h2>
        <ol className="jobs">
          {experience.map((job) => (
            <li key={job.company}>
              <div>
                <h3>{job.company}</h3>
                <p>{job.role}</p>
                <p className="soft">{formatMonth(job.start)} to {job.end ? formatMonth(job.end) : "now"}</p>
              </div>
              <div>
                <p className="jobs__summary">{job.summary}</p>
                <ul>{job.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              </div>
            </li>
          ))}
          {education.map((e) => (
            <li key={e.degree} className="jobs__study">
              <div><h3>{e.school.match(/\((.+)\)/)?.[1] ?? e.school}</h3><p className="soft">{e.period}</p></div>
              <p className="jobs__summary">{e.degree}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="block" data-weather="night">
        <h2 className="title" data-enter><Rise text="What I work with" /></h2>
        <dl className="tools">
          {domains.map((d) => (
            <div key={d.id}>
              <dt>{d.title}</dt>
              <dd>{d.tools.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <h3 className="tools__more">More code on GitHub</h3>
        <ul className="notes">
          {projectNotes.map((n) => (
            <li key={n.repo}>
              <a href={repoUrl(n.repo)} target="_blank" rel="noreferrer"><b>{n.title}</b><span>{n.short}</span></a>
            </li>
          ))}
        </ul>
      </section>

      <section id="certifications" className="block block--stars" data-weather="night">
        <h2 className="title" data-enter><Rise text={`${credentials.length} certificates, one sky`} /></h2>
        <p className="lead">Each star opens its public verification page. The brightest are exam-based certifications.</p>
        <Stars />
      </section>
    </main>
  );
}

