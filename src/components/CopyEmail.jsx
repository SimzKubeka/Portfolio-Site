import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { LuCheck, LuCopy } from "react-icons/lu";
import { CONTACT } from "../content";

// "Email me" only works when a mail app is set up, which many work laptops don't have.
// This gives a second route that always works, and says clearly whether it did.
const CopyEmail = ({ className = "" }) => {
  const [state, setState] = useState("idle"); // idle | copied | failed

  useEffect(() => {
    if (state === "idle") return undefined;
    const id = setTimeout(() => setState("idle"), 4000);
    return () => clearTimeout(id);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <span className={`inline-flex flex-wrap items-center gap-x-3 ${className}`}>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-[48px] items-center gap-2 underline decoration-1 underline-offset-[0.2em] hover:decoration-2"
      >
        {state === "copied" ? <LuCheck aria-hidden="true" className="h-5 w-5" /> : <LuCopy aria-hidden="true" className="h-5 w-5" />}
        {state === "copied" ? "Email copied" : "Copy email"}
      </button>
      <span role="status" aria-live="polite" className="text-sm">
        {state === "failed" && <>Couldn&rsquo;t copy. The address is {CONTACT.email}</>}
        {state === "copied" && <span className="sr-only">{CONTACT.email} copied to the clipboard</span>}
      </span>
    </span>
  );
};

CopyEmail.propTypes = { className: PropTypes.string };

export default CopyEmail;
