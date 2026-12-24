import { Link } from '../lib/router';
import { projects } from '../data/content';
import { projectSlug, serviceLandingPages } from '../data/seo-pages';

function ContentSection({ eyebrow, title, children }) {
  return (
    <section className="service-content-section">
      {eyebrow && <span className="portfolio-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function ServiceLandingPage({ path }) {
  const page = serviceLandingPages.find((item) => item.path === path);
  if (!page) return null;
  const related = page.relatedSlugs
    .map((slug) => projects.find((project) => projectSlug(project) === slug))
    .filter(Boolean);

  return (
    <div className="portfolio-page service-landing">
      <header className="phead">
        <div className="container phead__inner">
          <div className="phead__copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span className="crumbs__wire" aria-hidden="true" />
              <Link to="/services">Services</Link><span className="crumbs__wire" aria-hidden="true" />
              <span aria-current="page">{page.label}</span>
            </nav>
            <h1 className="phead__title">{page.label}</h1>
            <p className="lede phead__lede">{page.intro}</p>
            <p className="service-landing__fit"><strong>Best for:</strong> {page.bestFor}</p>
            <Link to="/contact" className="btn btn--primary">Discuss a project</Link>
          </div>
        </div>
      </header>

      <div className="container service-landing__body">
        <ContentSection eyebrow="THE PROBLEM" title="Where this helps">
          <ul className="service-content-grid">
            {page.challenges.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </ContentSection>

        <ContentSection eyebrow="POSSIBLE SCOPE" title="What can be included">
          <ul className="service-content-grid service-content-grid--features">
            {page.capabilities.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </ContentSection>

        <ContentSection eyebrow="DELIVERY" title="How the work takes shape">
          <ol className="service-approach">
            {page.approach.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></li>)}
          </ol>
        </ContentSection>

        <ContentSection eyebrow="TOOLS" title="Choose tools around the job">
          <p>The platform is selected around the workflow, permissions, integrations, maintenance needs and budget—not the other way around.</p>
          <ul className="svc__tools service-landing__tools">{page.tools.map((tool) => <li className="chip" key={tool}>{tool}</li>)}</ul>
        </ContentSection>

        {related.length > 0 && (
          <ContentSection eyebrow="RELATED BUILDS" title="Relevant project work">
            <div className="service-landing__projects">
              {related.map((project) => (
                <article key={project.title}>
                  <span className="portfolio-eyebrow">{project.badge || 'Project'}</span>
                  <h3>{project.title}</h3><p>{project.desc}</p>
                  <Link to={`/work/${projectSlug(project)}`}>View project <span aria-hidden="true">↗</span></Link>
                </article>
              ))}
            </div>
          </ContentSection>
        )}

        <ContentSection eyebrow="COMMON QUESTIONS" title="A few things worth knowing">
          <div className="service-landing__faqs">
            {page.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </ContentSection>

        <section className="service-landing__closing">
          <span className="portfolio-eyebrow">START WITH THE PROCESS</span>
          <h2>Tell me what needs to work better.</h2>
          <p>Share the current process, the tools involved and what a better outcome would look like. We can scope the right first step before choosing a platform.</p>
          <Link to="/contact" className="btn btn--primary">Start a project</Link>
        </section>
      </div>
    </div>
  );
}
