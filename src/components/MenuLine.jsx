import PropTypes from "prop-types";

const toneClass = {
  verified: "text-cobalt",
  now: "bg-amber text-amber-ink px-1.5",
  plain: "text-ink",
  next: "text-muted",
};

// One line of the menu: item, dotted leader, status on the right.
const MenuLine = ({ item, note, status, tone = "plain", href, as: Tag = "li" }) => {
  const next = tone === "next";
  const body = (
    <>
      <span className={`font-display text-lg font-semibold leading-snug sm:text-xl ${next ? "text-muted" : ""}`}>
        {item}
        {note && <span className="ml-2 align-middle font-sans text-sm font-medium text-muted">{note}</span>}
      </span>
      <span aria-hidden="true" className={`leader ${next ? "leader-next" : ""}`} />
      <span className={`tabular mt-1 shrink-0 self-start sm:self-auto font-mono text-sm uppercase tracking-wide sm:mt-0 ${toneClass[tone]}`}>
        {status}
      </span>
    </>
  );
  return (
    <Tag className="border-b border-ink/15 last:border-b-0">
      {href ? (
        <a
          href={href}
          className="flex flex-col py-3 no-underline transition-colors hover:text-cobalt sm:flex-row sm:items-baseline"
        >
          {body}
        </a>
      ) : (
        <div className="flex flex-col py-3 sm:flex-row sm:items-baseline">{body}</div>
      )}
    </Tag>
  );
};

MenuLine.propTypes = {
  item: PropTypes.string.isRequired,
  note: PropTypes.string,
  status: PropTypes.string.isRequired,
  tone: PropTypes.oneOf(["verified", "now", "plain", "next"]),
  href: PropTypes.string,
  as: PropTypes.elementType,
};

export default MenuLine;
