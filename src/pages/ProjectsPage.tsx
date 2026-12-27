import { ArrowUpRight } from 'lucide-react';
import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { ProjectContext, ProjectLinks, ProjectRow } from '../components/Projects';
import { projects, type Project } from '../data/projects';
import './catalogue.css';

const groups = [
  ['featured', 'Featured'],
  ['exploration', 'Other Explorations'],
  ['archive', 'Archive'],
] as const;

function IndexEntry({ project }: { project: Project }) {
  if (project.group === 'exploration') return <ProjectRow project={project} />;

  if (project.group === 'featured') {
    return (
      <article className="index-entry">
        <ProjectThumbnail compact {...project.thumbnail} />
        <h3>{project.title}</h3>
        <div>
          <p className="text-sm leading-relaxed text-muted">{project.description}</p>
          <p className="my-2 font-mono text-xs leading-relaxed text-muted">{project.technologies.join(' · ')}</p>
          <ProjectContext project={project} />
          <ProjectLinks project={project} index />
        </div>
      </article>
    );
  }

  return (
    <a className="index-entry" href={project.githubUrl}>
      <h3>{project.title}</h3>
      <div>
        <p className="text-sm leading-relaxed text-muted">{project.description}</p>
        {project.technologies.length > 0 && (
          <p className="mt-2 font-mono text-xs leading-relaxed text-muted">{project.technologies.join(' · ')}</p>
        )}
      </div>
      <span className="sr-only"> on GitHub</span>
      <ArrowUpRight className="text-accent" size={20} aria-hidden="true" />
    </a>
  );
}

export function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="page-width catalogue">
      <h1 tabIndex={-1} className="font-serif text-[clamp(3.5rem,6vw,5.5rem)] leading-none tracking-tight">
        Project <em className="text-accent">Index</em>
      </h1>
      {groups.map(([group, heading]) => (
        <section key={group} data-group={group} aria-labelledby={group}>
          <h2 id={group}>{heading}</h2>
          <ul>
            {projects.filter(project => project.group === group).map(project => (
              <li key={project.githubUrl}><IndexEntry project={project} /></li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
