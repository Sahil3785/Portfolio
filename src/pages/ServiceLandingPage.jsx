import { Link } from '../lib/router';
import { serviceLandingPages } from '../data/seo-pages';
import { services, projects } from '../data/content';

export default function ServiceLandingPage({ path }) {
  const page = serviceLandingPages.find((item) => item.path === path);
  if (!page) return null;
  const service = services.find((item) => item.id === page.serviceId);
  const related = projects.filter((project) => (project.services || []).includes(page.serviceId)).slice(0, 2);
  return (
    <div className="portfolio-page service-landing">
      <header className="phead"><div className="container phead__inner"><div className="phead__copy">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span className="crumbs__wire" aria-hidden="true" /><span aria-current="page">{page.label}</span></nav>
        <h1 className="phead__title">{page.label}</h1>
        <p className="lede phead__lede">{service?.short || 'A practical system designed around the way your business works.'}</p>
        <Link to="/contact" className="btn btn--primary">Discuss a project</Link>
      </div></div></header>
      <section className="container service-landing__body">
        <span className="portfolio-eyebrow">SERVICE OVERVIEW</span>
        <h2>What this service covers</h2>
        <p>{service?.text || 'A CRM designed around your sales process, customer records and team responsibilities.'}</p>
        <h2>What can be included</h2>
        <ul>{(service?.deliverables || ['Requirements and workflow mapping', 'Data structure and user experience', 'Build, testing and handover']).map((item) => <li key={item}>{item}</li>)}</ul>
        <h2>Related work</h2>
        <div className="service-landing__projects">{related.map((project) => <article key={project.title}><h3>{project.title}</h3><p>{project.desc}</p><Link to={`/work/${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>View project <span aria-hidden="true">↗</span></Link></article>)}</div>
      </section>
    </div>
  );
}
