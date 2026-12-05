import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { LuArrowDown } from "react-icons/lu";

const toneClass = {
  verified: "text-cobalt",
  now: "bg-amber text-amber-ink px-1.5",
  plain: "text-ink",
  next: "text-muted",
};

const EASE = [0.16, 1, 0.3, 1];

// One line of the menu: item, dotted leader, status on the right.
// The line slides in, then its leader draws across to the status, like a menu being written out.
const MenuLine = ({ item, note, status, tone = "plain", href, delay = 0, onLoad = false }) => {
  const next = tone === "next";
  const trigger = onLoad
    ? { initial: "hidden", animate: "shown" }
    : { initial: "hidden", whileInView: "shown", viewport: { once: true, amount: 0.6 } };

  const body = (
    <>
      <span className={`font-display text-lg font-semibold leading-snug sm:text-xl ${next ? "text-muted" : ""}`}>
        {item}
        {note && <span className="ml-2 align-middle font-sans text-sm font-medium text-muted">{note}</span>}
        {href && (
          <LuArrowDown
            aria-hidden="true"
            className="ml-1.5 inline h-4 w-4 align-[-0.1em] text-muted transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-cobalt"
          />
        )}
      </span>
      <motion.span
        aria-hidden="true"
        className={`leader origin-left ${next ? "leader-next" : ""}`}
        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { delay: delay + 0.15, duration: 0.7, ease: EASE } } }}
      />
      <motion.span
        className={`tabular mt-1 shrink-0 self-start font-mono text-sm uppercase tracking-wide sm:mt-0 sm:self-auto ${toneClass[tone]}`}
        variants={{ hidden: { opacity: 0, x: -8 }, shown: { opacity: 1, x: 0, transition: { delay: delay + 0.6, duration: 0.4, ease: EASE } } }}
      >
        {status}
      </motion.span>
    </>
  );

  const row = "flex flex-col py-3 sm:flex-row sm:items-baseline";
  return (
    <motion.li
      className="border-b border-ink/15 last:border-b-0"
      {...trigger}
      variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0, transition: { delay, duration: 0.5, ease: EASE } } }}
    >
      {href ? (
        <a href={href} className={`${row} group min-h-[48px] no-underline transition-colors hover:text-cobalt`}>
          {body}
        </a>
      ) : (
        <div className={row}>{body}</div>
      )}
    </motion.li>
  );
};

MenuLine.propTypes = {
  item: PropTypes.string.isRequired,
  note: PropTypes.string,
  status: PropTypes.string.isRequired,
  tone: PropTypes.oneOf(["verified", "now", "plain", "next"]),
  href: PropTypes.string,
  delay: PropTypes.number,
  onLoad: PropTypes.bool,
};

export default MenuLine;
