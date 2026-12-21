import Experience from '../components/Experience';
import NextPage from '../components/NextPage';
import PageHeader from '../components/PageHeader';
import { experience, pageFor } from '../data/content';
export default function ExperiencePage(){const roles=experience.filter((item)=>item.kind==='work');return <div className="portfolio-page experience-page"><PageHeader page={pageFor('/experience')}/><section className="experience-intro"><div className="container experience-intro__inner"><span className="portfolio-eyebrow">CAREER SNAPSHOT</span><p>Hands-on experience across no-code delivery, frontend development, databases and workflow automation.</p><div className="experience-intro__facts"><span><b>{roles.length}</b> professional roles</span><span><b>5+</b> core build areas</span><span><b>2024—</b> BCA journey</span></div></div></section><Experience/><NextPage current="/experience"/></div>}
