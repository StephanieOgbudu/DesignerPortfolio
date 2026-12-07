import { useEffect, useState } from 'react';
import { Nav } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import { caseStudies, projects } from './content.js';

// Hash routes (plain #names, so links work on any static host):
//   # → home · #work → home at projects · #about · #contact → about at contact
//   #<case-study id> (e.g. #quiet-mornings) → that case study
function resolve(hash) {
  if (caseStudies[hash]) return { page: 'case', id: hash };
  if (hash === 'about') return { page: 'about' };
  if (hash === 'contact') return { page: 'about', scrollTo: 'contact' };
  if (hash === 'work') return { page: 'home', scrollTo: 'work' };
  return { page: 'home' };
}

const readHash = () => window.location.hash.replace('#', '');

export default function App() {
  const [hash, setHash] = useState(readHash);
  const route = resolve(hash);

  useEffect(() => {
    const onHash = () => setHash(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const name = 'Stephanie Ogbudu';
    document.title =
      route.page === 'about' ? `About · ${name}`
      : route.page === 'case' ? `${projects.find((p) => p.study === route.id)?.title} · ${name}`
      : name;
    const target = route.scrollTo && document.getElementById(route.scrollTo);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <>
      <Nav page={route.page} />
      {route.page === 'home' && <Home />}
      {route.page === 'about' && <About />}
      {route.page === 'case' && <CaseStudy key={route.id} id={route.id} />}
    </>
  );
}
