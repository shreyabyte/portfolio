import { ArrowUpRight } from 'lucide-react';
import { contact, personalDetails as profile } from '../data/portfolioData';

const links = [
  ['GitHub', profile.github],
  ['LinkedIn', profile.linkedin],
];

export function ProfileLinks() {
  return (
    <div className="flex flex-wrap gap-x-5 text-sm font-semibold">
      {links.map(([label, href]) => (
        <a key={label} href={href} className="inline-flex min-h-11 items-center gap-1 hover:text-accent">
          {label}<ArrowUpRight size={14} className="text-accent" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="bg-surface">
      <div data-reveal="contact" className="page-width section-space flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="contact-title" className="font-serif text-[clamp(2.75rem,5.3vw,5rem)] leading-tight tracking-tight">
            {contact.heading}
          </h2>
          <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-muted md:text-base">{contact.message}</p>
        </div>
        <div className="min-w-0 md:shrink-0 md:max-w-[45%]">
          <div className="mb-2 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a className="inline-flex min-h-11 items-center gap-3 border-b border-accent font-serif text-4xl text-accent hover:text-interactive"
              href={'mailto:' + profile.email} aria-label={'Say Hello by email to ' + profile.email}>
              Say Hello <ArrowUpRight size={24} aria-hidden="true" />
            </a>
            <span className="select-all wrap-anywhere text-sm text-muted">{profile.email}</span>
          </div>
          <ProfileLinks />
        </div>
      </div>
    </section>
  );
}
