import { LuDownload, LuMail, LuLinkedin } from "react-icons/lu";
import portrait from "../assets/sims-portrait.jpg";
import MenuLine from "./MenuLine";
import { CONTACT, CV_URL, PERSON, PROOF } from "../content";

// First viewport: the menu card and the photo, set as panes in a black glazing wall.
const Wall = () => (
  <section aria-labelledby="intro-title" className="wall lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto]">
    <div className="pane pane-reveal flex flex-col lg:row-span-2" style={{ "--i": 0 }}>
      <p className="flex flex-wrap justify-between gap-x-6 gap-y-1 font-mono text-sm uppercase tracking-wider text-muted">
        <span>{PERSON.location}</span>
        <span className="tabular">8+ years</span>
      </p>
      <h1
        id="intro-title"
        className="mt-6 font-display text-[clamp(3.25rem,9vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.03em] sm:mt-8"
      >
        Sims Kubeka
      </h1>
      <p className="mt-4 font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-bold leading-tight">{PERSON.title}</p>
      <p className="mt-4 max-w-[62ch] text-lg text-ink/85">{PERSON.positioning}</p>

      <h2 className="mt-8 border-t-2 border-ink pt-4 font-display text-2xl font-bold sm:mt-10">Proof</h2>
      <ul className="mt-1">
        {PROOF.map((p) => (
          <MenuLine key={p.item} {...p} />
        ))}
      </ul>
    </div>

    <figure className="pane pane-reveal relative !p-0 overflow-hidden" style={{ "--i": 1 }}>
      <img
        src={portrait}
        alt="Sims Kubeka smiling, in a dark suit and bow tie"
        width="520"
        height="520"
        className="aspect-square h-full w-full object-cover lg:aspect-auto lg:max-h-[56vh]"
      />
      <figcaption className="sr-only">Sims Kubeka, engineer and chef</figcaption>
    </figure>

    <div className="pane pane-reveal on-cobalt bg-cobalt text-white" style={{ "--i": 2 }}>
      <a
        href={CV_URL}
        download
        className="flex items-center justify-between gap-4 border-b-2 border-white/80 pb-3 font-display text-2xl font-bold no-underline hover:border-white"
      >
        Download CV <LuDownload aria-hidden="true" className="h-6 w-6" />
      </a>
      <ul className="mt-5 space-y-3 text-lg">
        <li>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-3 underline decoration-white/50 hover:decoration-white">
            <LuMail aria-hidden="true" className="h-5 w-5" /> Email me
          </a>
        </li>
        <li>
          <a href={CONTACT.linkedin} className="inline-flex items-center gap-3 underline decoration-white/50 hover:decoration-white">
            <LuLinkedin aria-hidden="true" className="h-5 w-5" /> LinkedIn
          </a>
        </li>
      </ul>
      <p className="mt-5 font-mono text-sm uppercase tracking-wide text-white/85">{PERSON.availability}</p>
    </div>
  </section>
);

export default Wall;
