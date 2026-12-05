import MenuLine from "./MenuLine";
import { CERTIFICATIONS, EDUCATION, SKILLS } from "../content";

const Credentials = () => (
  <section id="skills" aria-labelledby="skills-title" className="wall md:grid-cols-2 lg:grid-cols-3">
    <div className="pane md:col-span-2 lg:col-span-3">
      <h2 id="skills-title" className="font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">
        Skills and certifications
      </h2>
    </div>

    {SKILLS.map((s) => (
      <div key={s.group} className="pane">
        <h3 className="font-display text-2xl font-bold">{s.group}</h3>
        {s.note && <p className="mt-1 text-sm text-muted">{s.note}</p>}
        <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[1.0625rem]">
          {s.items.map((it, i) => (
            <li key={it}>
              {it}
              {i < s.items.length - 1 && <span aria-hidden="true" className="ml-2 text-muted">·</span>}
            </li>
          ))}
        </ul>
      </div>
    ))}

    <div id="certifications" className="pane md:col-span-2">
      <h3 className="font-display text-2xl font-bold">Certifications</h3>
      <ul className="mt-2">
        {CERTIFICATIONS.map((c) => (
          <MenuLine key={c.code} item={c.name} note={c.name === c.code ? undefined : c.code} status={c.status} tone={c.tone} />
        ))}
      </ul>
    </div>

    <div className="pane">
      <h3 className="font-display text-2xl font-bold">Education</h3>
      <ul className="mt-2">
        {EDUCATION.map((e) => (
          <li key={e.name} className="border-b border-ink/15 py-3 last:border-b-0">
            <span className="block font-semibold leading-snug">{e.name}</span>
            <span className="block text-muted">
              {e.place} · <span className="tabular font-mono text-sm">{e.dates}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Credentials;
