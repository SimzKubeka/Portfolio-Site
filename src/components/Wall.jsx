import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { LuDownload, LuMail, LuLinkedin } from "react-icons/lu";
import portrait from "../assets/sims-portrait.jpg";
import MenuLine from "./MenuLine";
import CopyEmail from "./CopyEmail";
import NewTab from "./NewTab";
import { EXTERNAL } from "../external";
import Pane from "./Pane";
import { CONTACT, CV_META, CV_URL, PERSON, PROOF } from "../content";

const EASE = [0.16, 1, 0.3, 1];

// Each word of the name rises out of a slot once the card has landed.
const Word = ({ children, delay }) => (
  <span className="block overflow-hidden pb-[0.06em]">
    <motion.span
      className="block"
      initial={{ y: "105%" }}
      animate={{ y: 0, transition: { delay, duration: 0.8, ease: EASE } }}
    >
      {children}
    </motion.span>
  </span>
);

Word.propTypes = { children: PropTypes.node.isRequired, delay: PropTypes.number.isRequired };

// First viewport: the menu card and the photo, set as panes in a black glazing wall.
const Wall = () => (
  <section aria-labelledby="intro-title" className="wall lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto]">
    <Pane onLoad i={0} className="flex flex-col lg:row-span-2">
      <p className="flex flex-wrap justify-between gap-x-6 gap-y-1 font-mono text-sm uppercase tracking-wider text-muted">
        <span>{PERSON.location}</span>
        <span className="tabular">8+ years in software</span>
      </p>
      <h1
        id="intro-title"
        aria-label={PERSON.name}
        className="mt-6 font-display text-[clamp(3.25rem,9vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.03em] sm:mt-8 sm:flex sm:gap-[0.25em]"
      >
        <Word delay={0.45}>Sims</Word>
        <Word delay={0.55}>Kubeka</Word>
      </h1>
      <motion.p
        className="mt-4 font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-bold leading-tight"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.75, duration: 0.6, ease: EASE } }}
      >
        {PERSON.title}
      </motion.p>
      <motion.p
        className="mt-4 max-w-[62ch] text-lg text-ink/85"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.9, duration: 0.6 } }}
      >
        {PERSON.positioning}
      </motion.p>

      <h2 className="mt-8 border-t-2 border-ink pt-4 font-display text-2xl font-bold sm:mt-10">Proof</h2>
      <ul className="mt-1">
        {PROOF.map((p, idx) => (
          <MenuLine key={p.item} {...p} onLoad delay={1.0 + idx * 0.12} />
        ))}
      </ul>
    </Pane>

    <Pane as="figure" onLoad i={1} className="relative overflow-hidden !p-0 lg:min-h-[22rem]">
      <motion.img
        src={portrait}
        alt="Sims Kubeka smiling, in a dark suit and bow tie"
        width="520"
        height="520"
        className="aspect-square h-full w-full object-cover object-[50%_25%] lg:absolute lg:inset-0 lg:aspect-auto"
        initial={{ scale: 1.14 }}
        animate={{ scale: 1, transition: { delay: 0.2, duration: 1.6, ease: EASE } }}
      />
    </Pane>

    <Pane onLoad i={2} className="on-cobalt bg-cobalt text-white">
      <a
        href={CV_URL}
        download
        className="group flex items-center justify-between gap-4 border-b-2 border-white/80 pb-3 font-display text-2xl font-bold no-underline hover:border-white"
      >
        <span>
          Download CV
          <span className="block font-mono text-sm font-medium uppercase tracking-wide text-white/85">{CV_META}</span>
        </span>
        <LuDownload aria-hidden="true" className="h-6 w-6 transition-transform duration-300 group-hover:translate-y-1" />
      </a>
      <ul className="mt-3 text-lg">
        <li className="flex flex-wrap items-center gap-x-6">
          <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-[48px] items-center gap-3 underline decoration-white/50 hover:decoration-white">
            <LuMail aria-hidden="true" className="h-5 w-5" /> Email me
          </a>
          <CopyEmail />
        </li>
        <li>
          <a href={CONTACT.linkedin} {...EXTERNAL} className="inline-flex min-h-[48px] items-center gap-3 underline decoration-white/50 hover:decoration-white">
            <LuLinkedin aria-hidden="true" className="h-5 w-5" /> LinkedIn
            <NewTab />
          </a>
        </li>
      </ul>
      <p className="mt-3 font-mono text-sm uppercase tracking-wide text-white/85">{PERSON.availability}</p>
    </Pane>
  </section>
);

export default Wall;
