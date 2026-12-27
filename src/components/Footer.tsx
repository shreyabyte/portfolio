import { ArrowUp } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { personalDetails } from '../data/portfolioData';
import { ProfileLinks } from './Contact';

export function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="page-width flex flex-wrap items-center justify-between gap-x-3 border-t border-divider py-5 text-muted">
      <small className="font-mono text-xs">© {new Date().getFullYear()} {personalDetails.name}</small>
      {pathname.replace(/\/$/, '') === '/projects' && (
        <div className="order-last w-full md:order-none md:w-auto"><ProfileLinks /></div>
      )}
      <Link to={pathname + '#top'} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-accent">
        Back to top <ArrowUp size={16} aria-hidden="true" />
      </Link>
    </footer>
  );
}
