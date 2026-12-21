import { ArrowRight, ArrowUpRight } from '../components/Icons';
import { Link } from '../lib/router';
import { profile, projects, services, experience } from '../data/content';

const featured = [
  projects.find((p) => p.title === 'Asha Deep School Portal'),
  projects.find((p) => p.title === 'Company CRM'),
  projects.find((p) => p.title === 'Quotation Generator'),
].filter(Boolean);

function Blueprint() {
  return (
    <div className="new-hero__blueprint" aria-label="Example business workflow from website to CRM to automated follow-up">
      <div className="blueprint__top"><span className="blueprint__dots"><i /><i /><i /></span><span>BUSINESS SYSTEM / 001</span><span className="blueprint__live">CONNECTED</span></div>
      <div className="blueprint__canvas">
        <div className="blueprint__line blueprint__line--one" />
        <div className="blueprint__line blueprint__line--two" />
        <div className="blueprint__node blueprint__node--web"><span className="blueprint__icon">↗</span><b>Website</b><small>New enquiry</small></div>
        <div className="blueprint__node blueprint__node--crm"><span className="blueprint__icon">▦</span><b>CRM</b><small>Lead created</small></div>
        <div className="blueprint__node blueprint__node--auto"><span className="blueprint__icon">✳</span><b>Automation</b><small>Follow-up sent</small></div>
        <span className="blueprint__pulse blueprint__pulse--a" /><span className="blueprint__pulse blueprint__pulse--b" />
      </div>
      <div className="blueprint__bottom"><span><i /> EXAMPLE WORKFLOW</span><span>LESS MANUAL WORK <b>↗</b></span></div>
      <div className="blueprint__note"><span>01</span><p>One connected flow.<br /><b>Fewer things to chase.</b></p></div>
    </div>
  );
}

function NewHero() {
  return (
    <section className="new-hero">
      <div className="container">
        <div className="new-hero__eyebrow"><span /> INDEPENDENT DEVELOPER & AUTOMATION BUILDER <span className="new-hero__location">BASED IN INDIA · WORKING WORLDWIDE</span></div>
        <div className="new-hero__grid">
          <div className="new-hero__copy">
            <p className="new-hero__kicker">WEBSITES · BUSINESS TOOLS · AUTOMATION</p>
            <h1>Make work<br /><em>flow better.</em></h1>
            <p className="new-hero__lede">I build websites, client portals, CRMs and automations that bring your everyday business work into one clear, connected system.</p>
            <div className="new-hero__actions"><Link to="/contact" className="new-button">Discuss your project <ArrowUpRight /></Link><Link to="/work" className="new-text-link">Explore selected work <ArrowRight /></Link></div>
            <div className="new-hero__trust"><img className="new-hero__avatar" src={profile.photo} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = profile.photoFallback; }} alt="Sahil" /><span><b>Hey, I'm Sahil.</b><small>Web · No-code · Automation</small></span><span className="new-hero__trust-divider" /><span className="new-hero__availability"><i /> Available for select projects</span></div>
          </div>
          <Blueprint />
        </div>
        <div className="new-hero__bottom"><span>SCROLL TO EXPLORE</span><span>01 — 05</span></div>
      </div>
    </section>
  );
}

function CapabilitySection() {
  return (
    <section className="new-capabilities">
      <div className="container">
        <div className="new-section-intro"><div><span className="new-label">WHAT I CAN BUILD</span><h2>Tools that work<br /><em>better together.</em></h2></div><p>From your first customer enquiry to the work that happens behind the scenes, every part should work together.</p></div>
        <div className="new-service-list">
          {services.map((service, i) => (
            <Link to="/services" key={service.id} className="new-service-row">
              <span className="new-service-number">0{i + 1}</span><span className="new-service-main"><b>{service.title}</b><small>{service.short}</small></span><span className="new-service-tools">{service.tools.slice(0, 3).join(' / ')}</span><span className="new-service-arrow"><ArrowUpRight /></span>
            </Link>
          ))}
        </div>
        <div className="new-capabilities__foot"><span>ONE PROJECT OR A CONNECTED ECOSYSTEM</span><Link to="/services">See all services <ArrowRight /></Link></div>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section className="new-work">
      <div className="container">
        <div className="new-section-intro new-section-intro--work"><div><span className="new-label">SELECTED WORK / 2025—26</span><h2>Real projects.<br /><em>Practical outcomes.</em></h2></div><p>A look at the websites, internal tools and connected systems built to solve specific business needs.</p></div>
        <div className="new-project-grid">
          {featured.map((project, i) => (
            <article className={`new-project new-project--${i + 1}`} key={project.title}>
              <a className="new-project__visual" href={project.live || project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
                {project.media ? <img src={project.media} alt={`${project.title} project preview`} loading="lazy" /> : <div className="new-project__placeholder"><span>CRM</span><span>LEADS</span><span>TEAM</span></div>}
                <span className="new-project__open"><ArrowUpRight /></span>
              </a>
              <div className="new-project__meta"><span>0{i + 1} / CASE STUDY</span><span>{project.badge || 'PRODUCT BUILD'}</span></div>
              <h3>{project.title}</h3><p>{project.desc}</p>
              <div className="new-project__tags">{project.tech.slice(0, 4).map((t) => <span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="new-work__more"><Link to="/work" className="new-button new-button--outline">View all projects <ArrowUpRight /></Link></div>
      </div>
    </section>
  );
}

function Approach() {
  const steps = [
    ['01', 'Understand the problem', 'We start with what is slowing your team down, not a tool or template.'],
    ['02', 'Map the right solution', 'I outline the screens, data and integrations before building.'],
    ['03', 'Build, test, refine', 'You see progress in stages and can give feedback as we go.'],
    ['04', 'Launch with confidence', 'Your system goes live with a clear handover and next steps.'],
  ];
  return (
    <section className="new-approach"><div className="container"><div className="new-approach__head"><span className="new-label">A CLEAR WAY OF WORKING</span><h2>Clear steps.<br /><em>No guesswork.</em></h2><p>You stay in the loop from the first conversation to launch, with clear milestones and room to review the work.</p></div><div className="new-steps">{steps.map(([n, title, desc]) => <div className="new-step" key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>
  );
}

function AboutAndContact() {
  const current = experience.find((e) => e.kind === 'work' && e.current);
  return (
    <section className="new-about"><div className="container new-about__grid"><img className="new-about__mark" src={profile.photo} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = profile.photoFallback; }} alt="Sahil" /><div><span className="new-label">A LITTLE ABOUT ME</span><h2>I build for people,<br /><em>not just screens.</em></h2><p>I'm Sahil, a web and automation developer working across no-code platforms, frontend development and business systems. At {current?.org || 'VR Automations'}, I turn day-to-day business needs into practical portals, internal tools and connected workflows—built to be useful, reliable and straightforward to manage.</p><Link to="/about" className="new-text-link">More about my approach <ArrowRight /></Link></div><div className="new-about__cta"><span>HAVE A PROJECT IN MIND?</span><h3>Let's make your<br />next idea work.</h3><Link to="/contact" className="new-button">Tell me about your project <ArrowUpRight /></Link><a href={`mailto:${profile.email}`} className="new-about__email">{profile.email}</a></div></div></section>
  );
}

export default function Home() {
  return <div className="new-home"><NewHero /><CapabilitySection /><SelectedWork /><Approach /><AboutAndContact /></div>;
}
