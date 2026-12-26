import { setIntent } from '../lib/intent';
import { Link } from '../lib/router';
import '../styles/business-extra.css';

const problems = [
  { title: 'I need a website that brings enquiries', fix: 'A fast, clear website with a form that reaches you directly.', service: 'websites' },
  { title: 'My leads get missed', fix: 'Automatic capture, alerts and follow-ups.', service: 'automation' },
  { title: 'Everything runs on Excel', fix: 'A simple CRM or portal your whole team can use.', service: 'nocode' },
];

export default function Problems() {
  return (
    <section className="bx bx--dark">
      <div className="container">
        <h2>What is slowing your business down?</h2>
        <div className="bx__grid">
          {problems.map((p) => (
            <Link key={p.service} to="/contact" className="bx__card" onClick={() => setIntent({ services: [p.service] })}>
              <h3>{p.title}</h3>
              <p>{p.fix}</p>
              <span>Get a plan for this</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
