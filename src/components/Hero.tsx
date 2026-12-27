import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hero, personalDetails as profile } from '../data/portfolioData';
import { BotanicalIllustration } from './BotanicalIllustration';

const profiles = [
  ['GitHub', profile.github],
  ['LinkedIn', profile.linkedin],
  ['LeetCode', profile.leetcode],
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="page-width hero">
      <div>
        <p className="byline font-mono text-muted">{hero.descriptor}</p>
        <h1 tabIndex={-1} id="hero-title" className="font-serif">{profile.name}</h1>
        <p className="academic font-mono text-muted">
          <span className="whitespace-nowrap">{hero.degree} · {profile.academicYear} · IGDTUW</span>{' '}
          <span className="whitespace-nowrap"><span className="academic-divider mx-1">|</span>{' '}
            <span className="font-medium text-accent">{profile.cgpa} CGPA</span>
          </span>
        </p>
        <p className="hero-intro">{hero.introduction}</p>
        <div className="hero-links">
          <Link to="/#work" className="explore">Explore Work <ArrowDown size={17} /></Link>
          <div className="flex gap-5">
            {profiles.map(([name, url]) => (
              <a key={name} href={url} className="inline-flex min-h-11 items-center gap-1 hover:text-accent">
                {name}<ArrowUpRight size={14} className="text-accent" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="plate">
        <BotanicalIllustration />
      </div>
    </section>
  );
}
