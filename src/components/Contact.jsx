import { LuDownload, LuGithub, LuInstagram, LuLinkedin, LuMail, LuPhone } from "react-icons/lu";
import Pane from "./Pane";
import CopyEmail from "./CopyEmail";
import NewTab from "./NewTab";
import { EXTERNAL } from "../external";
import { CONTACT, CV_META, CV_URL, PERSON } from "../content";

const links = [
  { icon: LuMail, label: CONTACT.email, href: `mailto:${CONTACT.email}`, copy: true },
  { icon: LuPhone, label: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: LuLinkedin, label: "LinkedIn", href: CONTACT.linkedin, external: true },
  { icon: LuGithub, label: "GitHub", href: CONTACT.github, external: true },
  { icon: LuInstagram, label: "Instagram", href: CONTACT.instagram, external: true },
];

const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="wall">
    <Pane className="on-cobalt bg-cobalt text-white">
      <h2 id="contact-title" className="font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">
        Let&rsquo;s talk
      </h2>
      <p className="mt-3 max-w-[55ch] text-lg text-white/90">
        {PERSON.location}. {PERSON.availability}.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map(({ icon: Icon, label, href, external, copy }) => (
          <li key={href} className={copy ? "flex flex-wrap items-center gap-x-5 sm:col-span-2 lg:col-span-1" : ""}>
            <a
              href={href}
              {...(external ? EXTERNAL : {})}
              className="inline-flex min-h-[48px] items-center gap-3 text-lg underline decoration-white/50 hover:decoration-white"
            >
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
              <span className="break-all sm:break-normal">{label}</span>
              {external && <NewTab />}
            </a>
            {copy && <CopyEmail className="text-lg" />}
          </li>
        ))}
      </ul>
      <a
        href={CV_URL}
        download
        className="mt-8 inline-flex items-center gap-3 bg-white px-6 py-4 font-display text-xl font-bold text-cobalt no-underline transition-colors hover:bg-glass"
      >
        <LuDownload aria-hidden="true" className="h-5 w-5" /> Download CV
        <span className="font-mono text-sm font-medium uppercase tracking-wide">{CV_META}</span>
      </a>
    </Pane>
  </section>
);

export default Contact;
