import { useLayoutEffect, useRef } from 'react';
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { usePageMotion } from './hooks/usePageMotion';
import { pageMeta } from './data/pageMeta';
import { useTheme } from './hooks/useTheme';
import { ProjectsPage } from './pages/ProjectsPage';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigation = useNavigationType();
  const positions = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => { history.scrollRestoration = previous; };
  }, []);

  useLayoutEffect(() => {
    const meta = location.pathname.replace(/\/$/, '') === '/projects' ? pageMeta.projects : pageMeta.home;
    document.title = meta.title;
    document.querySelectorAll<HTMLMetaElement>('meta[data-page]').forEach(tag => {
      tag.content = tag.dataset.page === 'title' ? meta.title : meta.description;
    });

    const saved = navigation === 'POP' ? positions.current.get(location.key) : undefined;
    const target = document.getElementById(location.hash.slice(1));
    if (saved !== undefined) {
      window.scrollTo(0, saved);
    } else if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    } else {
      const top = location.hash === '#top';
      const smooth = top && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'instant' });
      if (top) document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true });
      else if (navigation === 'PUSH') document.querySelector('h1')?.focus({ preventScroll: true });
    }

    const remember = () => { positions.current.set(location.key, window.scrollY); };
    remember();
    window.addEventListener('scroll', remember);
    return () => window.removeEventListener('scroll', remember);
  }, [location, navigation]);

  usePageMotion(location.pathname);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={
          <main id="main" tabIndex={-1}>
            <Hero />
            <Projects />
            <Achievements />
            <Contact />
          </main>
        } />
        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>
      <Footer />
    </>
  );
}
