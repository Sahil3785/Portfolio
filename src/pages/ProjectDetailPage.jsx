import { Link } from '../lib/router';
import { projects } from '../data/content';
import { projectSlug } from '../data/seo-pages';

function Section({ eyebrow, title, children }) {
  return (
    <section className="project-detail__section">
      <span className="portfolio-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function ProjectDetailPage({ path }) {
  const slug = path.slice('/work/'.length).replace(/\/$/, '');
  const project = projects.find((item) => projectSlug(item) === slug);
  if (!project) return null;
  const study = project.caseStudy || {};
  const isDemo = project.projectType === 'Demo build';

  return (
    <div className="portfolio-page project-detail">
      <header className="phead">
        <div className="container phead__inner">
          <div className="phead__copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span className="crumbs__wire" aria-hidden="true" />
              <Link to="/work">Work</Link><span className="crumbs__wire" aria-hidden="true" />
              <span aria-current="page">{project.title}</span>
            </nav>
            <span className={`project-detail__type ${isDemo ? 'is-demo' : 'is-real'}`}>{project.projectType || 'Project'}</span>
            <span className="portfolio-eyebrow">{project.badge || 'Project overview'}</span>
            <h1 className="phead__title">{project.title}</h1>
            <p className="lede phead__lede">{project.desc}</p>
            <div className="project-detail__actions">
              {project.live && <a className="btn btn--primary" href={project.live} target="_blank" rel="noreferrer">View live project</a>}
              {project.link && <a className="btn btn--outline" href={project.link} target="_blank" rel="noreferrer">View source</a>}
            </div>
          </div>
        </div>
      </header>

      {project.media && (
        <div className="container project-detail__media">
          <img src={project.media} alt={`${project.title} interface preview`} loading="lazy" decoding="async" />
        </div>
      )}

      <section className="container project-detail__body">
        {isDemo && (
          <aside className="project-detail__notice">
            <strong>Independent demo build</strong>
            <p>This is a demonstration project created to show an approach and feature set. It is not presented as a commissioned client engagement.</p>
          </aside>
        )}
        <Section eyebrow={isDemo ? 'THE DEMO BRIEF' : 'PROJECT CONTEXT'} title={isDemo ? 'The problem explored' : 'The challenge'}>
          <p>{study.context || project.desc}</p>
        </Section>
        <Section eyebrow="IMPLEMENTATION" title={isDemo ? 'How the prototype is structured' : 'How it was built'}>
          <p>{study.build || project.desc}</p>
        </Section>
        <Section eyebrow="SCOPE" title={isDemo ? 'What the demo includes' : 'What was delivered'}>
          <p>{study.delivered || 'The project scope and implementation details are being documented.'}</p>
        </Section>
        <Section eyebrow="TECH STACK" title="Tools and technologies">
          <ul className="project-detail__tech">{project.tech.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </Section>
        <section className="project-detail__closing">
          <span className="portfolio-eyebrow">HAVE A SIMILAR REQUIREMENT?</span>
          <h2>Let's map out the right solution.</h2>
          <p>Share the process, users and tools involved. We can define a practical scope before choosing the technology.</p>
          <Link to="/contact" className="btn btn--primary">Discuss a project</Link>
        </section>
        <p className="project-detail__back"><Link to="/work">← Back to all work</Link></p>
      </section>
    </div>
  );
}
