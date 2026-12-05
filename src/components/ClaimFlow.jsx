import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// UnderCover's path for one claim. The lit step walks the path while the diagram is on screen.
const MAIN = ["Claims queue", "Queue agent", "Claim agent", "Policy lookup", "Decision"];
const OUTCOMES = [
  { label: "Within the limit", result: "Paid once. A second payment is refused." },
  { label: "Over the limit", result: "Held for a handler's sign-off." },
  { label: "Fails twice", result: "Left for a handler." },
];
const STEPS = MAIN.length + OUTCOMES.length;

const ClaimFlow = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS), 1100);
    return () => clearInterval(id);
  }, [inView, reduce]);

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
      <figcaption className="mt-3 px-1 text-sm text-white/80">
        The limit, the single payment and the hand-off are enforced by the backend, not by the prompt.
      </figcaption>
    </figure>
  );
};

export default ClaimFlow;
