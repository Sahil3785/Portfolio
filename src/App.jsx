import { useCallback, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Cursor from './components/Cursor';
import Footer from './components/Footer';
import Nav from './components/Nav';
import Preloader from './components/Preloader';
import QuickDock from './components/QuickDock';
import Spine from './components/Spine';
import Transition from './components/Transition';
import { pageFor, pages } from './data/content';
import { initAnchorLinks, initReveals, initSmoothScroll, jumpTo, reducedMotion } from './lib/motion';
import { useRouter } from './lib/router';
import About from './pages/About';
import ContactPage from './pages/ContactPage';
import ExperiencePage from './pages/ExperiencePage';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ServicesPage from './pages/ServicesPage';
import ToolkitPage from './pages/ToolkitPage';
import WorkPage from './pages/WorkPage';

const ROUTES = {
  '/': Home,
  '/services': ServicesPage,
  '/about': About,
  '/work': WorkPage,
  '/experience': ExperiencePage,
  '/skills': ToolkitPage,
  '/contact': ContactPage,
};

const COVER_MS = 700;
const REVEAL_MS = 750;

function setMeta(path) {
  const page = pageFor(path);
  const title = page ? page.title : 'Page not found | Sahil';
  const description = page ? page.description : pages[0].description;
  const canonicalPath = path === '/' ? '/' : (path.endsWith('/') && path !== '/' ? path.slice(0, -1) : path);
  const url = `https://www.buildwithsahil.me${canonicalPath}`;
  document.title = title;

  const setMetaTag = (selector, attribute, key, value) => {
    let tag = document.head.querySelector(selector);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attribute, key);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', value);
  };

  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', url);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}

export default function App() {
  const { path } = useRouter();
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(path);
  const [phase, setPhase] = useState('idle'); // idle | cover | reveal
  const mainRef = useRef(null);
  const handleIntroDone = useCallback(() => setReady(true), []);

  useEffect(() => {
    const stopSmooth = initSmoothScroll();
    const stopAnchors = initAnchorLinks();
    return () => {
      stopSmooth();
      stopAnchors();
    };
  }, []);

  // Page change: cover the screen, swap the page underneath, then reveal it.
  useEffect(() => {
    if (path === shown) return;
    if (reducedMotion()) {
      setShown(path);
      jumpTo(0);
      return;
    }
    setPhase('cover');
    const swap = setTimeout(() => {
      setShown(path);
      jumpTo(0);
      setPhase('reveal');
    }, COVER_MS);
    const done = setTimeout(() => setPhase('idle'), COVER_MS + REVEAL_MS);
    return () => {
      clearTimeout(swap);
      clearTimeout(done);
    };
  }, [path, shown]);

  // Per-page title, reveals and focus.
  useEffect(() => {
    setMeta(shown);
    const stop = initReveals(mainRef.current || document);
    return stop;
  }, [shown]);

  useEffect(() => {
    if (phase === 'reveal' && mainRef.current) mainRef.current.focus({ preventScroll: true });
  }, [phase]);

  const Page = ROUTES[shown] || NotFound;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="page-bg" aria-hidden="true">
        <span className="blob blob--a" />
        <span className="blob blob--b" />
        <span className="blob blob--c" />
        <span className="blob blob--d" />
      </div>
      <div className="grain" aria-hidden="true" />

      <Preloader onDone={handleIntroDone} />
      <Transition phase={phase} path={path} />
      <Cursor />
      <Nav />
      <Spine />

      <main id="main" ref={mainRef} tabIndex={-1} key={shown}>
        <Page ready={ready} />
      </main>

      <Footer key={`footer-${shown}`} />
      <QuickDock />
      <Analytics />
    </>
  );
}
