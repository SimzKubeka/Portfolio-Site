import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { LuPause, LuPlay } from "react-icons/lu";

// UnderCover's path for one claim. The lit step walks the path while the diagram is on screen.
const MAIN = ["Claims queue", "Queue agent", "Claim agent", "Policy lookup", "Decision"];
const OUTCOMES = [
  { label: "Within the limit", result: "Paid once. A second payment is refused." },
  { label: "Over the limit", result: "Held for a handler's sign-off." },
  { label: "Fails twice", result: "Left for a handler." },
];
const STEPS = MAIN.length + OUTCOMES.length;
const PASSES = 2; // stops by itself after two walks through the path (WCAG 2.2.2)

const ClaimFlow = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  const [ticks, setTicks] = useState(0);
  const [playing, setPlaying] = useState(true);
  const running = playing && !reduce && ticks < STEPS * PASSES;

  // When the walk ends or is paused, clear the highlight so no single box reads as "the result".
  useEffect(() => {
    if (!running) setStep(-1);
  }, [running]);

  useEffect(() => {
    if (!inView || !running) return undefined;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % STEPS);
      setTicks((t) => t + 1);
    }, 1100);
    return () => clearInterval(id);
  }, [inView, running]);

  const toggle = () => {
    if (running) {
      setPlaying(false);
    } else {
      if (ticks >= STEPS * PASSES) setTicks(0);
      setPlaying(true);
    }
  };
  const showButton = !reduce; // with reduced motion the diagram stays still, so there is nothing to pause

  const lit = (i) => step === i;
  const box = (on) =>
    `px-3 py-2.5 font-mono text-sm transition-colors duration-500 ${on ? "bg-cobalt text-white" : "bg-glass text-ink"}`;

  return (
    <figure ref={ref} className="on-dark bg-bar p-[10px] sm:p-[14px]">
      <ol className="grid gap-[10px] sm:grid-cols-5" aria-label="How a claim moves through UnderCover">
        {MAIN.map((s, i) => (
          <li key={s} className={box(lit(i))}>
            {s}
          </li>
        ))}
      </ol>
      <ul className="mt-[10px] grid gap-[10px] sm:mt-[14px] sm:grid-cols-3">
        {OUTCOMES.map((o, i) => (
          <li key={o.label} className={box(lit(MAIN.length + i))}>
            <span className="block font-sans font-bold">{o.label}</span>
            <span className="block font-sans">{o.result}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-4 px-1 text-sm text-white/80">
        <span className="py-2">The limit, the single payment and the hand-off are enforced by the backend, not by the prompt.</span>
        {showButton && (
          <button
            type="button"
            onClick={toggle}
            className="inline-flex min-h-[48px] items-center gap-2 font-mono uppercase tracking-wide text-white underline decoration-white/50 hover:decoration-white"
          >
            {running ? <LuPause aria-hidden="true" className="h-4 w-4" /> : <LuPlay aria-hidden="true" className="h-4 w-4" />}
            {running ? "Pause" : "Play"}
            <span className="sr-only"> the claim walkthrough</span>
          </button>
        )}
      </figcaption>
    </figure>
  );
};

export default ClaimFlow;
