import PropTypes from "prop-types";
import { LuArrowUpRight } from "react-icons/lu";
import ClaimFlow from "./ClaimFlow";
import Pane from "./Pane";
import NewTab from "./NewTab";
import { EXTERNAL } from "../external";
import { EARLIER_WORK, PROJECTS, UNDERCOVER } from "../content";

const Stack = ({ items }) => (
  <p className="mt-5 font-mono text-sm text-muted">
    <span className="sr-only">Built with: </span>
    {items.join(" · ")}
  </p>
);
Stack.propTypes = { items: PropTypes.arrayOf(PropTypes.string).isRequired };

const Points = ({ points }) => (
  <ul className="mt-4 space-y-2">
    {points.map((p) => (
      <li key={p} className="flex gap-3">
        <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-3 shrink-0 bg-ink" />
        <span>{p}</span>
      </li>
    ))}
  </ul>
);
Points.propTypes = { points: PropTypes.arrayOf(PropTypes.string).isRequired };

const OutLink = ({ href, children }) => (
  <a
    href={href}
    {...EXTERNAL}
    className="inline-flex min-h-[48px] items-center gap-1 font-bold text-cobalt underline decoration-cobalt/40 hover:decoration-cobalt"
  >
    {children}
    <LuArrowUpRight aria-hidden="true" className="h-4 w-4" />
    <NewTab />
  </a>
);
OutLink.propTypes = { href: PropTypes.string.isRequired, children: PropTypes.node.isRequired };

const Work = () => (
  <section id="work" aria-labelledby="work-title" className="wall lg:grid-cols-2">
    <Pane className="lg:col-span-2">
      <h2 id="work-title" className="font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">
        Selected work
      </h2>
    </Pane>

    <Pane as="article" i={1} id="undercover" aria-labelledby="undercover-title" className="grid gap-8 lg:col-span-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div>
        <h3 id="undercover-title" className="font-display text-3xl font-bold">
          {UNDERCOVER.name}
        </h3>
        <p className="mt-1 font-mono text-sm uppercase tracking-wide text-muted">{UNDERCOVER.label}</p>
        <p className="mt-4 text-lg">{UNDERCOVER.summary}</p>
        <Points points={UNDERCOVER.points} />
        <Stack items={UNDERCOVER.stack} />
      </div>
      <div className="self-center">
        <ClaimFlow />
      </div>
    </Pane>

    {PROJECTS.map((p, idx) => (
      <Pane as="article" key={p.id} i={idx} id={p.id} aria-labelledby={`${p.id}-title`} className="flex flex-col">
        <h3 id={`${p.id}-title`} className="font-display text-3xl font-bold">
          {p.name}
        </h3>
        <p className="mt-1 font-mono text-sm uppercase tracking-wide text-muted">{p.label}</p>
        <p className="mt-4 text-lg">{p.summary}</p>
        <Points points={p.points} />
        <Stack items={p.stack} />
        <p className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
          {p.links.map((l) => (
            <OutLink key={l.href} href={l.href}>
              {l.label}
              <span className="sr-only"> for {p.name}</span>
            </OutLink>
          ))}
        </p>
      </Pane>
    ))}

    <Pane className="lg:col-span-2">
      <h3 className="font-display text-2xl font-bold">Earlier frontend work</h3>
      <ul className="mt-3">
        {EARLIER_WORK.map((w) => (
          <li key={w.name} className="flex flex-col gap-1 border-b border-ink/15 py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-4">
            <span className="font-display text-xl font-semibold">{w.name}</span>
            <span className="text-muted">{w.note}</span>
            <span aria-hidden="true" className="leader" />
            <span className="flex gap-5">
              <OutLink href={w.href}>
                Live<span className="sr-only"> site for {w.name}</span>
              </OutLink>
              <OutLink href={w.code}>
                Code<span className="sr-only"> for {w.name}</span>
              </OutLink>
            </span>
          </li>
        ))}
      </ul>
    </Pane>
  </section>
);

export default Work;
