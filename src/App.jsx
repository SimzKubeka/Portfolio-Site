import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { LuDownload } from "react-icons/lu";
import Wall from "./components/Wall";
import About from "./components/About";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import { CV_META, CV_URL, PERSON } from "./content";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

// Which section is on screen, so the nav can show where you are on a long page.
const useCurrentSection = () => {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const seen = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        setCurrent(ids.find((id) => seen.get(id)) || "");
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return current;
};

const App = () => {
  const current = useCurrentSection();
  return (
  <MotionConfig reducedMotion="user">
    <a
      href="#main"
      className="sr-only z-50 bg-white px-4 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to content
    </a>

    {/* Always one action away from the CV. */}
    <a
      href={CV_URL}
      download
      aria-label={`Download CV (${CV_META})`}
      className="on-cobalt print:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 bg-cobalt px-4 py-3 font-mono text-sm font-medium uppercase tracking-wider text-white no-underline shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-colors hover:bg-cobalt-deep lg:bottom-auto lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:px-3 lg:py-5 lg:[writing-mode:vertical-rl]"
    >
      <LuDownload aria-hidden="true" className="h-4 w-4 lg:rotate-90" />
      Download CV
    </a>

    <div className="mx-auto max-w-wall px-[10px] sm:px-[14px] lg:pr-16">
      <header className="on-dark sticky top-0 z-30 -mx-[10px] flex items-center justify-between gap-x-6 bg-bar px-[10px] text-white sm:-mx-[14px] sm:px-[14px]">
        <a href="#main" className="hidden min-h-[48px] items-center font-display text-xl font-extrabold no-underline lg:inline-flex">
          {PERSON.name}
        </a>
        <nav aria-label="Sections" className="w-full lg:w-auto">
          <ul className="flex justify-between gap-x-1 sm:justify-start sm:gap-x-2">
            {NAV.map((n) => {
              const here = current === n.href.slice(1);
              return (
                <li key={n.href}>
                  <a
                    href={n.href}
                    aria-current={here ? "location" : undefined}
                    className={`inline-flex min-h-[48px] items-center px-1.5 no-underline decoration-2 underline-offset-[0.35em] sm:px-2.5 ${
                      here ? "text-white underline" : "text-white/80 hover:text-white hover:underline"
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="grid outline-none gap-[10px] pb-[10px] sm:gap-[14px] sm:pb-[14px]">
        <Wall />
        <About />
        <Work />
        <Experience />
        <Credentials />
        <Contact />
      </main>

      <footer className="on-dark flex flex-wrap justify-between gap-2 py-6 pb-24 text-sm text-white/75 lg:pb-6">
        <p>© {new Date().getFullYear()} {PERSON.fullName}</p>
        <p>Built with React, Vite and Tailwind CSS.</p>
      </footer>
    </div>
  </MotionConfig>
  );
};

export default App;
