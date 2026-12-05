import Pane from "./Pane";
import { EXPERIENCE } from "../content";

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title" className="wall">
    <Pane>
      <h2 id="experience-title" className="font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">
        Experience
      </h2>
    </Pane>
    {EXPERIENCE.map((job) => (
      <Pane
        as="article"
        key={job.id}
        id={job.id}
        aria-labelledby={`${job.id}-title`}
        className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12"
      >
        <header>
          <h3 id={`${job.id}-title`} className="font-display text-2xl font-bold leading-tight sm:text-3xl">
            {job.company}
          </h3>
          <p className="mt-1 text-lg font-medium">{job.role}</p>
          <p className="mt-2">
            <span
              className={`tabular font-mono text-sm uppercase tracking-wide ${
                job.current ? "bg-amber px-1.5 text-amber-ink" : "text-muted"
              }`}
            >
              {job.dates}
            </span>
          </p>
        </header>
        <div className="max-w-[70ch]">
          <p className="text-lg">{job.summary}</p>
          <ul className="mt-4 space-y-2">
            {job.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-3 shrink-0 bg-ink" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Pane>
    ))}
  </section>
);

export default Experience;
