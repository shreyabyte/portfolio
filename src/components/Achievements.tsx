import { ArrowUpRight, Star } from 'lucide-react';
import { contributions } from '../data/contributions';
import { achievementsData, personalDetails } from '../data/portfolioData';

const heading = 'font-serif text-[clamp(2.75rem,4vw,3.5rem)] leading-tight';
const link = 'inline-flex min-h-11 items-center gap-1.5 text-accent hover:underline underline-offset-4';

function OpenSource() {
  return (
    <section data-reveal="source" id="open-source" tabIndex={-1} aria-labelledby="source-title" className="pt-9">
      <h2 id="source-title" className={heading}>Open Source</h2>
      <p className="mt-2 text-[15px] text-muted">Selected repositories I've contributed to.</p>
      <ul className="mt-6 divide-y divide-divider border-y border-divider">
        {contributions.map(repo => (
          <li key={repo.name} className="pt-4 pb-1">
            <div className="flex items-center gap-3">
              <h3 className="font-serif text-[1.75rem] leading-tight">{repo.name}</h3>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                <Star size={13} aria-hidden="true" />
                <span aria-hidden="true">{repo.stars >= 1000 ? (repo.stars / 1000).toFixed(1) + 'k' : repo.stars}</span>
                <span className="sr-only">{repo.stars} stars as of {repo.verifiedOn}</span>
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{repo.description}</p>
            <div className="flex flex-wrap gap-x-6 font-mono text-[13px]">
              {repo.links.map(({ href, label }) => (
                <a key={href} href={href} className={link}>
                  {label}<ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <a href={personalDetails.github} className={link + ' mt-3 text-sm font-semibold'}>
        More on GitHub <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}

function Milestones() {
  return (
    <section data-reveal="milestones" aria-labelledby="milestones-title" className="pt-9">
      <h2 id="milestones-title" className={heading}>Milestones</h2>
      <ul className="mt-5 divide-y divide-divider">
        {achievementsData.map(item => (
          <li key={item.title} className={item.featured ? 'pb-5' : 'py-4 last:pb-0'}>
            <h3 className={item.featured
              ? 'font-serif text-[clamp(2rem,2.7vw,2.5rem)] leading-tight'
              : 'font-serif text-[1.65rem] leading-tight'}>{item.title}</h3>
            <p className={item.featured
              ? 'mt-2 font-serif text-[2rem] leading-tight italic text-accent'
              : 'mt-1 text-sm text-muted'}>{item.result}</p>
            {item.detail && <p className="mt-2 text-[15px] text-muted">{item.detail}</p>}
            {item.earnedCertificates?.length ? (
              <p className="mt-1 font-mono text-[13px] text-muted">
                {item.earnedCertificates.map(({ name, url }, index) => (
                  <span key={name}>
                    {index > 0 && ' · '}
                    {url ? (
                      <a href={url} className={link} aria-label={name + ' certificate'}>
                        {name}<ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : name}
                  </span>
                ))}
              </p>
            ) : null}
            {item.credentialProfileUrl && (
              <a href={item.credentialProfileUrl} className={link + ' text-sm'}>
                Credential profile <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Achievements() {
  return (
    <div className="page-width grid items-start gap-x-[8vw] gap-y-4 border-t border-divider pb-[var(--section-gap)] md:grid-cols-[1.15fr_1fr]">
      <OpenSource />
      <Milestones />
    </div>
  );
}
