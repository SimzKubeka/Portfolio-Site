import portraitAlt from "../assets/sims-portrait-alt.jpg";
import Pane from "./Pane";
import { ABOUT } from "../content";

// Coloured glass for the personal panes. Text colours keep AA contrast on each.
const TONES = {
  oxblood: { pane: "bg-oxblood text-white on-dark", detail: "text-white/85" },
  amber: { pane: "bg-amber text-amber-ink", detail: "text-amber-ink" },
  cobalt: { pane: "bg-cobalt text-white on-cobalt", detail: "text-white/85" },
  bottle: { pane: "bg-bottle text-white on-dark", detail: "text-white/85" },
};

const About = () => (
  <section id="about" aria-labelledby="about-title" className="wall md:grid-cols-2 lg:grid-cols-4">
    <Pane i={0} className="md:col-span-2 lg:col-span-3">
      <h2 id="about-title" className="font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">
        About me
      </h2>
      <p className="mt-5 max-w-[30ch] font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight">{ABOUT.lede}</p>
      <div className="mt-6 max-w-[62ch] space-y-3 text-lg">
        {ABOUT.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Pane>

    <Pane as="figure" i={1} className="overflow-hidden !p-0 md:col-span-2 lg:col-span-1">
      <img
        src={portraitAlt}
        alt="Sims Kubeka in a checked shirt and bow tie"
        width="520"
        height="520"
        loading="lazy"
        className="aspect-square h-full w-full object-cover"
      />
    </Pane>

    {ABOUT.facts.map((f, idx) => (
      <Pane key={f.title} i={idx} className={`flex min-h-[9rem] flex-col justify-end ${TONES[f.tone].pane}`}>
        <p className="font-display text-2xl font-bold leading-tight">{f.title}</p>
        {f.detail && <p className={`mt-1 font-mono text-sm uppercase tracking-wide ${TONES[f.tone].detail}`}>{f.detail}</p>}
      </Pane>
    ))}
  </section>
);

export default About;
