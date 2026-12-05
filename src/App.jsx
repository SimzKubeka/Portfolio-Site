import { MotionConfig } from "framer-motion";
import { LuDownload } from "react-icons/lu";
import Wall from "./components/Wall";
import About from "./components/About";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import { CV_URL, PERSON } from "./content";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const App = () => (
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
      className="on-cobalt fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 bg-cobalt px-4 py-3 font-mono text-sm font-medium uppercase tracking-wider text-white no-underline shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-colors hover:bg-cobalt-deep lg:bottom-auto lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:px-3 lg:py-5 lg:[writing-mode:vertical-rl]"
    >
      <LuDownload aria-hidden="true" className="h-4 w-4 lg:rotate-90" />
      Download CV
    </a>

    <div className="mx-auto max-w-wall px-[10px] sm:px-[14px] lg:pr-16">
      <header className="on-dark flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-white">
        <a href="#main" className="font-display text-xl font-extrabold no-underline">
          {PERSON.name}
        </a>
        <nav aria-label="Sections">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-white/85 no-underline hover:text-white hover:underline">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main" className="grid gap-[10px] pb-[10px] sm:gap-[14px] sm:pb-[14px]">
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

export default App;
