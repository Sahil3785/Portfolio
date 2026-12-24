import { useEffect, useState } from 'react';
import CtaBand from '../components/CtaBand';
import NextPage from '../components/NextPage';
import PageHeader from '../components/PageHeader';
import Spotlight from '../components/Spotlight';
import { MoreOnGitHub, Project } from '../components/Work';
import { pageFor, projects, services } from '../data/content';
import { clearIntent, peekIntent } from '../lib/intent';
const FILTERS = [{ id: 'all', title: 'All work' }, ...services.filter((s) => projects.some((p) => (p.services || []).includes(s.id)))];

export default function WorkPage() {
  // Start with the same markup on the server and client, then restore any saved filter.
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const intent = peekIntent();
    if (intent && FILTERS.some((item) => item.id === intent.filter)) setFilter(intent.filter);
    clearIntent('filter');
  }, []);

  const visible = filter === 'all' ? projects : projects.filter((p) => (p.services || []).includes(filter));
  const count = (id) => id === 'all' ? projects.length : projects.filter((p) => (p.services || []).includes(id)).length;

  return (
    <div className="portfolio-page work-page">
      <PageHeader page={pageFor('/work')}>
        <div className="filters work-page__filters" role="group" aria-label="Filter projects by service" data-reveal style={{ '--d': '0.3s' }}>
          {FILTERS.map((f) => <button key={f.id} type="button" className={`filter ${filter === f.id ? 'is-on' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.title}<span>{count(f.id)}</span></button>)}
        </div>
      </PageHeader>
      {filter === 'all' && <Spotlight />}
      <section className="work-catalog" aria-labelledby="work-catalog-title">
        <div className="container">
          <div className="portfolio-section-head">
            <div><span className="portfolio-eyebrow">PROJECT ARCHIVE / {String(visible.length).padStart(2, '0')} BUILDS</span><h2 id="work-catalog-title">Built to solve<br /><em>real work.</em></h2></div>
            <p>Each project starts with a practical problem. Explore the interface, the tools behind it and the decisions that shaped the build.</p>
          </div>
          <div className="work-catalog__grid">
            {visible.map((project, index) => <div className="work-catalog__item" key={project.title}><span className="work-catalog__index">PROJECT / {String(index + 1).padStart(2, '0')}</span><Project project={project} /></div>)}
          </div>
          <MoreOnGitHub />
        </div>
      </section>
      <CtaBand title="Have a similar challenge?" text="Share the workflow or product you want to improve. I’ll help shape a sensible first version." />
      <NextPage current="/work" />
    </div>
  );
}
