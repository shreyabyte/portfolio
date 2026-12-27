import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { personalDetails } from '../data/portfolioData';
import type { ThemeMode } from '../types';

const sections = [
  ['Work', '/#work'],
  ['Open Source', '/#open-source'],
  ['Contact', '/#contact'],
];

export function Navbar({ theme, toggleTheme }: { theme: ThemeMode; toggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const desktop = window.matchMedia('(min-width: 48rem)');
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);

  return (
    <header ref={header} className="sticky top-0 z-40 bg-background transition-colors"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}>
      <div className="page-width flex h-16 items-center border-b border-divider md:h-19">
        <Link to="/" className="mr-auto inline-flex min-h-11 items-center font-serif text-[1.65rem] tracking-tight hover:text-accent">
          {personalDetails.name}
        </Link>
        <button type="button" onClick={toggleTheme}
          className="theme-switch grid size-11 place-items-center hover:text-accent md:order-last md:ml-5 md:-mr-3"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
          {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <button type="button" ref={trigger} aria-expanded={open} aria-controls="primary"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          className="-mr-2 grid size-11 place-items-center md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary" aria-label="Main"
          data-open={open}
          className="flex absolute inset-x-0 top-full flex-col border-b border-divider bg-background px-[var(--gutter)] py-3 text-sm font-semibold md:static md:flex-row md:gap-9 md:border-0 md:p-0">
          {sections.map(([label, path]) => (
            <Link key={path} to={path} className="nav-item flex min-h-11 w-fit items-center">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
