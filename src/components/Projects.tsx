import { ArrowRight, ArrowUpRight, Award, CodeXml } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects, type Project, type FeaturedProject } from '../data/projects';
import { ProjectThumbnail } from './ProjectThumbnail';
import './projects.css';

function Technologies({ items }: { items: string[] }) {
  return (
    <ul className="tech" aria-label="Technologies">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function ProjectContext({ project }: { project: FeaturedProject }) {
  const isContext = project.highlight === 'context';
  const Icon = isContext ? CodeXml : Award;
  return (
    <p className={`project-context flex items-start gap-2 text-[13px] font-semibold ${isContext ? 'text-muted' : 'text-accent'}`}>
      <Icon className="mt-0.5 shrink-0" size={16} aria-hidden="true" />
      <span className="text-balance">{project.context}</span>
    </p>
  );
}

export function ProjectLinks({ project, index = false }: { project: FeaturedProject; index?: boolean }) {
  const links = [
    { label: 'GitHub', url: project.githubUrl },
    ...(project.demo.available ? [{ label: 'Live Demo', url: project.demo.url }] : []),
  ];
  const resources = index ? project.resources : undefined;
  return (
    <div className="flex flex-wrap gap-x-5">
      {[links, resources].map(group => group?.length ? (
        <div key={group[0].url} className="flex flex-wrap gap-x-5">
          {group.map(({ label, url }) => (
            <a key={url} className="work-link" href={url} aria-label={label + ' for ' + project.title}>
              {label}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      ) : null)}
    </div>
  );
}

function Feature({ project }: { project: FeaturedProject }) {
  return (
    <>
      <ProjectThumbnail {...project.thumbnail} />
      <div>
        <p className="font-mono text-xs tracking-wide text-muted">{project.category}</p>
        <h3 className="mt-2 font-serif text-[clamp(2rem,2.55vw,2.35rem)] leading-tight">{project.title}</h3>
      </div>
      <p className="text-[15px] leading-relaxed text-muted">{project.description}</p>
      <Technologies items={project.technologies} />
      <ProjectLinks project={project} />
      <ProjectContext project={project} />
    </>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <a className="project-row" href={project.githubUrl}>
      <h3 className="font-serif text-[1.65rem] leading-tight">{project.title}</h3>
      <p className="text-sm leading-relaxed text-muted">{project.description}</p>
      {project.technologies.length > 0 && <Technologies items={project.technologies} />}
      <span className="sr-only"> on GitHub</span>
      <ArrowUpRight className="text-accent" size={20} />
    </a>
  );
}

export function Projects() {
  return (
    <div className="page-width">
      <section id="work" tabIndex={-1} aria-labelledby="work-title" className="border-t border-divider pt-9">
        <h2 data-reveal="work" id="work-title" className="mb-9 font-serif text-[clamp(2.75rem,4vw,3.5rem)] leading-tight">Selected Work</h2>
        <div className="features">
          {projects.map(project => project.group === 'featured' &&
            <article data-reveal={project.title} key={project.githubUrl} className="feature"><Feature project={project} /></article>)}
        </div>
      </section>
      <section data-reveal="explorations" className="section-space" aria-labelledby="explore-title">
        <h2 id="explore-title" className="mb-6 font-serif text-[clamp(2.1rem,3vw,2.75rem)] leading-tight">Other Explorations</h2>
        <ul className="border-b border-divider">
          {projects.map(project => project.group === 'exploration' &&
            <li key={project.githubUrl}><ProjectRow project={project} /></li>)}
        </ul>
        <Link className="work-link mt-5" to="/projects">View all projects <ArrowRight size={17} /></Link>
      </section>
    </div>
  );
}
