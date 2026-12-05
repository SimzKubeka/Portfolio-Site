import { LuDownload, LuGithub, LuInstagram, LuLinkedin, LuMail, LuPhone } from "react-icons/lu";
import portraitAlt from "../assets/sims-portrait-alt.jpg";
import { CONTACT, CV_URL, PERSON } from "../content";

const links = [
  { icon: LuMail, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: LuPhone, label: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: LuLinkedin, label: "LinkedIn", href: CONTACT.linkedin },
  { icon: LuGithub, label: "GitHub", href: CONTACT.github },
  { icon: LuInstagram, label: "Instagram", href: CONTACT.instagram },
];

const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="wall md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
    <div className="pane on-cobalt bg-cobalt text-white">
      <h2 id="contact-title" className="font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">
        Let&rsquo;s talk
      </h2>
      <p className="mt-3 max-w-[55ch] text-lg text-white/90">
        {PERSON.location}. {PERSON.availability}.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {links.map(({ icon: Icon, label, href }) => (
          <li key={href}>
            <a href={href} className="inline-flex items-center gap-3 text-lg underline decoration-white/50 hover:decoration-white">
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
              <span className="break-all sm:break-normal">{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <a
        href={CV_URL}
        download
        className="mt-8 inline-flex items-center gap-3 bg-white px-6 py-4 font-display text-xl font-bold text-cobalt no-underline transition-colors hover:bg-glass"
      >
        <LuDownload aria-hidden="true" className="h-5 w-5" /> Download CV
      </a>
    </div>
    <figure className="pane !p-0 overflow-hidden">
      <img
        src={portraitAlt}
        alt="Sims Kubeka in a checked shirt and bow tie"
        width="520"
        height="520"
        loading="lazy"
        className="aspect-square h-full w-full object-cover"
      />
    </figure>
  </section>
);

export default Contact;
