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
import PricingPage from './pages/PricingPage';
import ServicesPage from './pages/ServicesPage';
import ToolkitPage from './pages/ToolkitPage';
import WorkPage from './pages/WorkPage';
import ServiceLandingPage from './pages/ServiceLandingPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import BlogPage from './pages/BlogPage';
import { seoPageFor } from './data/seo-pages';
import './styles/seo-pages.css';

const ROUTES = {
  '/': Home,
  '/services': ServicesPage,
  '/pricing': PricingPage,
  '/about': About,
  '/work': WorkPage,
  '/experience': ExperiencePage,
  '/skills': ToolkitPage,
  '/contact': ContactPage,
  '/blog': BlogPage,
  '/client-portal-development': () => <ServiceLandingPage path="/client-portal-development" />,
  '/custom-crm': () => <ServiceLandingPage path="/custom-crm" />,
  '/business-automation': () => <ServiceLandingPage path="/business-automation" />,
  '/business-websites': () => <ServiceLandingPage path="/business-websites" />,
};

const COVER_MS = 700;
const REVEAL_MS = 750;

function setMeta(path) {
  const page = seoPageFor(path, pages) || pageFor(path);
  const title = page ? page.title : 'Page not found | Sahil';
  const description = page ? page.description : pages[0].description;
  const canonicalPath = path === '/' ? '/' : (path.endsWith('/') && path !== '/' ? path.slice(0, -1) : path);
  const url = `https://www.buildwithsahil.me${canonicalPath}`;
  const image = 'https://www.buildwithsahil.me/img/sahil.jpg';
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
  setMetaTag('meta[name="robots"]', 'name', 'robots', page ? 'index,follow,max-image-preview:large' : 'noindex,follow');
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', url);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', image);
  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', image);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;

  let structured = document.head.querySelector('#page-structured-data');
  if (!structured) {
    structured = document.createElement('script');
    structured.id = 'page-structured-data';
    structured.type = 'application/ld+json';
    document.head.appendChild(structured);
  }
  structured.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url,
    isPartOf: { '@type': 'WebSite', name: 'Build with Sahil', url: 'https://www.buildwithsahil.me/' },
    about: { '@type': 'Person', name: 'Sahil', jobTitle: 'Web, No-code & Automation Developer', url: 'https://www.buildwithsahil.me/about' },
  });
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

  const isProjectPage = shown.startsWith('/work/');
  const Page = ROUTES[shown] || (isProjectPage ? () => <ProjectDetailPage path={shown} /> : NotFound);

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
