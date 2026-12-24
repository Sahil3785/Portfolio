import { Link } from '../lib/router';
import { projects } from '../data/content';
import { projectSlug } from '../data/seo-pages';

export default function ProjectDetailPage({ path }) {
  const slug = path.slice('/work/'.length).replace(/\/$/, '');
  const project = projects.find((item) => projectSlug(item) === slug);
  if (!project) return null;
  const study = project.caseStudy || {};
  return (
    <div className="portfolio-page project-detail">
      <header className="phead"><div className="container phead__inner"><div className="phead__copy">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span className="crumbs__wire" aria-hidden="true" /><Link to="/work">Work</Link><span className="crumbs__wire" aria-hidden="true" /><span aria-current="page">{project.title}</span></nav>
        <span className="portfolio-eyebrow">{project.badge || 'Project'}</span><h1 className="phead__title">{project.title}</h1><p className="lede phead__lede">{project.desc}</p>
        <div className="project-detail__actions">{project.live && <a className="btn btn--primary" href={project.live} target="_blank" rel="noreferrer">View live project</a>}<a className="btn btn--outline" href={project.link} target="_blank" rel="noreferrer">View source</a></div>
      </div></div></header>
      {project.media && <div className="container project-detail__media"><img src={project.media} alt={`${project.title} project interface screenshot`} loading="lazy" /></div>}
      <section className="container project-detail__body">
        <h2>The problem</h2><p>{study.context || project.desc}</p>
        <h2>The solution</h2><p>{study.build || project.desc}</p>
        <h2>What was delivered</h2><p>{study.delivered || 'The project scope and implementation details are being documented.'}</p>
        <h2>Tools used</h2><ul>{project.tech.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        <Link to="/contact" className="btn btn--primary">Discuss a similar project</Link>
      </section>
    </div>
  );
}
