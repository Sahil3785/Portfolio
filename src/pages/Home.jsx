import { ArrowRight, ArrowUpRight } from '../components/Icons';
import Enquiry from '../components/Enquiry';
import Faq from '../components/Faq';
import Plans from '../components/Plans';
import Problems from '../components/Problems';
import Rotator from '../components/motion/Rotator';
import { Link } from '../lib/router';
import { profile, projects, services, experience } from '../data/content';
import '../styles/business-redesign.css';

const featured = [
  projects.find((p) => p.title === 'Asha Deep School Portal'),
  projects.find((p) => p.title === 'Company CRM'),
  projects.find((p) => p.title === 'Quotation Generator'),
].filter(Boolean);

function Blueprint() {
  return (
    <div className="product-scene" aria-label="Illustrated business workspace showing a CRM dashboard, client portal and connected automation">
      <div className="product-scene__glow" />
      <div className="scene-window">
        <div className="scene-window__bar"><span className="scene-dots"><i /><i /><i /></span><span>workspace / overview</span><span className="scene-window__secure">● LIVE WORKSPACE</span></div>
        <div className="scene-dashboard">
          <aside className="scene-sidebar"><b className="scene-brand"><i /> flowdesk</b><span className="is-active">◫ Overview</span><span>▤ Contacts</span><span>◷ Activity</span><span>⚙ Settings</span><div className="scene-profile"><i>SK</i><span><b>Workspace</b><small>Business account</small></span></div></aside>
          <div className="scene-main">
            <div className="scene-heading"><div><small>MONDAY, DECEMBER 21</small><b>Good morning, team <em>✳</em></b></div><span>＋ New lead</span></div>
            <div className="scene-metrics"><div><small>Total leads</small><b>1,284 <i>↗ 12.8%</i></b><span className="scene-spark scene-spark--one" /></div><div><small>In progress</small><b>248 <i>↗ 8.2%</i></b><span className="scene-spark scene-spark--two" /></div><div><small>Won this month</small><b>₹4.8L <i>↗ 18%</i></b><span className="scene-spark scene-spark--three" /></div></div>
            <div className="scene-lower"><div className="scene-table"><header><b>Recent enquiries</b><small>View all ↗</small></header><div className="scene-table__row"><i className="scene-avatar scene-avatar--a">AR</i><span><b>Arjun Rao</b><small>Website enquiry</small></span><em>New</em></div><div className="scene-table__row"><i className="scene-avatar scene-avatar--b">MS</i><span><b>Meera Shah</b><small>Referral</small></span><em className="is-warm">In review</em></div><div className="scene-table__row"><i className="scene-avatar scene-avatar--c">VK</i><span><b>Vikram Kumar</b><small>Contact form</small></span><em className="is-done">Qualified</em></div></div><div className="scene-activity"><b>Pipeline health</b><div className="scene-donut"><span>78<small>%</small></span></div><small>Tasks on track</small><div className="scene-progress"><i /></div></div></div>
          </div>
        </div>
      </div>
      <div className="scene-float scene-float--automation"><span className="scene-float__icon">✳</span><div><small>AUTOMATION RUN</small><b>New lead follow-up</b><em><i /> Completed just now</em></div><span className="scene-check">✓</span></div>
      <div className="scene-float scene-float--portal"><span className="scene-portal-icon">▣</span><div><small>CLIENT PORTAL</small><b>Project workspace</b><span className="scene-portal-lines"><i /><i /><i /></span></div><span className="scene-portal-arrow">↗</span></div>
      <div className="scene-stamp"><span>DESIGNED</span><b>TO WORK</b><i>✳</i></div>
      <div className="scene-caption"><i /> CONNECTED BUSINESS SYSTEMS <span>01 / 03</span></div>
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
            <p className="new-hero__kicker">YOUR BUSINESS, WITH LESS BUSYWORK.</p>
            <h1>I build systems that<br /><em><Rotator words={['save your team time', 'connect your tools', 'keep work moving']} active /></em>so you can grow.</h1>
            <p className="new-hero__lede">I design and build the websites, portals, CRMs and automations that help small teams spend less time managing tools—and more time moving forward.</p>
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

function BusinessOutcomes() {
  const items = [
    ['01', 'Capture better enquiries', 'Clear websites and forms that give potential customers an obvious next step.'],
    ['02', 'Keep work connected', 'Portals, CRMs and databases that give your team one dependable place to work.'],
    ['03', 'Reduce repeat admin', 'Automations that move information and follow-ups between the tools you already use.'],
  ];
  return (
    <section className="new-outcomes" aria-label="Business outcomes">
      <div className="container">
        <div className="new-outcomes__head"><span className="new-label">BUILT AROUND YOUR BUSINESS</span><p>Useful systems should make everyday work clearer—not add another tool to manage.</p></div>
        <div className="new-outcomes__grid">
          {items.map(([number, title, text]) => <article className="new-outcome" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>
  );
}

function ServiceArtwork({ kind }) {
  return (
    <div className={`service-art service-art--${kind}`} aria-hidden="true">
      <div className="service-art__backdrop" />
      <div className="service-art__panel">
        <div className="service-art__top"><i /><i /><i /><span>{kind === 'workflow' ? 'AUTOMATION FLOW' : kind === 'storefront' ? 'WEBSITE PREVIEW' : kind === 'sync' ? 'DATA CONNECTION' : kind === 'nocode' ? 'CLIENT PORTAL' : 'APP DASHBOARD'}</span></div>
        <div className="service-art__body">
          <div className="service-art__rail"><i /><i /><i /><i /></div>
          <div className="service-art__content"><b /><b /><div className="service-art__blocks"><i /><i /><i /></div><div className="service-art__line" /><div className="service-art__line service-art__line--short" /></div>
        </div>
      </div>
      <span className="service-art__badge">{kind === 'workflow' ? '↗ CONNECTED' : kind === 'storefront' ? '✳ RESPONSIVE' : kind === 'sync' ? '↔ IN SYNC' : kind === 'nocode' ? '▣ ROLE BASED' : '◫ CUSTOM UI'}</span>
    </div>
  );
}

function CapabilitySection() {
  return (
    <section className="new-capabilities">
      <div className="container">
        <div className="new-section-intro"><div><span className="new-label">WHAT I CAN BUILD</span><h2>Good work starts<br />with the <em>right system.</em></h2></div><p>Not another collection of disconnected tools. A practical setup shaped around how your business actually works.</p></div>
        <div className="service-card-grid">
          {services.map((service, i) => <Link to="/services" key={service.id} className="service-card">
            <ServiceArtwork kind={service.preview} />
            <div className="service-card__body"><span className="service-card__number">0{i + 1} / SERVICE</span><span className="service-card__arrow"><ArrowUpRight /></span><h3>{service.title}</h3><p>{service.short}</p><div className="service-card__tools">{service.tools.slice(0, 3).map((tool) => <span key={tool}>{tool}</span>)}</div></div>
          </Link>)}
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
        <div className="new-section-intro new-section-intro--work"><div><span className="new-label">SELECTED WORK / 2025—26</span><h2>Built to solve<br /><em>real problems.</em></h2></div><p>From business operations to multi-platform applications—each build starts with a real use case.</p></div>
        <div className="new-project-grid">
          {featured.map((project, i) => (
            <article className={`new-project new-project--${i + 1}`} key={project.title}>
              <a className="new-project__visual" href={project.live || project.link || '#work'} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
                {project.media ? <img src={project.media} alt={`${project.title} project preview`} loading="lazy" /> : <div className="new-project__placeholder"><span>CRM</span><span>LEADS</span><span>TEAM</span></div>}
                <span className="new-project__open"><ArrowUpRight /></span>
              </a>
              <div className="new-project__meta"><span>0{i + 1} / CASE STUDY</span><span>{project.badge || 'PRODUCT BUILD'}</span></div>
              <h3>{project.title}</h3><p>{project.desc}</p>
              {project.caseStudy && <details className="new-project__case-study"><summary>Read the project breakdown <span aria-hidden="true">+</span></summary><p><b>Context:</b> {project.caseStudy.context}</p><p><b>Build:</b> {project.caseStudy.build}</p><p><b>Delivered:</b> {project.caseStudy.delivered}</p></details>}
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
  return <section className="new-approach"><div className="container"><div className="new-approach__head"><span className="new-label">A CLEAR WAY OF WORKING</span><h2>Simple process.<br /><em>Thoughtful execution.</em></h2><p>Whether it is a website or a connected operations system, you know what is happening at every step.</p></div><div className="new-steps">{steps.map(([n, title, desc]) => <div className="new-step" key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>;
}

function AboutAndContact() {
  const current = experience.find((e) => e.kind === 'work' && e.current);
  return <section className="new-about"><div className="container new-about__grid"><img className="new-about__mark" src={profile.photo} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = profile.photoFallback; }} alt="Sahil" /><div><span className="new-label">A LITTLE ABOUT ME</span><h2>Builder mindset.<br /><em>Business first.</em></h2><p>I'm Sahil, a developer working across no-code platforms, frontend engineering and workflow automation. At {current?.org || 'VR Automations'}, I turn business requirements into portals, internal tools and connected workflows. I care about making the result useful, maintainable and easy for a team to run.</p><Link to="/about" className="new-text-link">More about my approach <ArrowRight /></Link></div><div className="new-about__cta"><span>HAVE A PROJECT IN MIND?</span><h3>Let's make work<br />flow better.</h3><Link to="/contact" className="new-button">Tell me what you need <ArrowUpRight /></Link><a href={`mailto:${profile.email}`} className="new-about__email">{profile.email}</a></div></div></section>;
}

export default function Home() {
  return <div className="new-home"><NewHero /><Problems /><BusinessOutcomes /><SelectedWork /><Plans /><CapabilitySection /><Approach /><Faq /><AboutAndContact /><Enquiry /></div>;
}
