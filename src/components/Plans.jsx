import { useState } from 'react';
import { plans, terms } from '../data/pricing';
import { setIntent } from '../lib/intent';
import { Link } from '../lib/router';
import '../styles/business-extra.css';

export default function Plans() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return (
    <section className="bx" id="pricing">
      <div className="container">
        <h2>Clear starting prices</h2>
        <p className="bx__sub">Pick what you need. You get a fixed quote before any work starts.</p>
        <div className="bx__tabs" role="group" aria-label="Service">
          {plans.map((p, i) => (
            <button key={p.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{p.name}</button>
          ))}
        </div>
        <div className="bx__grid">
          {plan.tiers.map((t) => (
            <article className="bx__card" key={t.name}>
              <h3>{t.name}</h3>
              <strong>{t.price}</strong>
              <ul>{t.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <small>{terms[t.name]}</small>
              <Link to="/contact" className="new-button bx__btn" onClick={() => setIntent({ services: [plan.service], message: `I am interested in the ${plan.name} ${t.name} pack (${t.price}).` })}>
                Choose {t.name}
              </Link>
            </article>
          ))}
        </div>
        <p className="bx__note">50% advance. Domain, hosting and paid tools are billed separately. Monthly care from ₹3,000.</p>
      </div>
    </section>
  );
}
