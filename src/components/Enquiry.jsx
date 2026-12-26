import { useState } from 'react';
import { WEB3FORMS_KEY, profile } from '../data/content';
import '../styles/business-extra.css';

export default function Enquiry() {
  const [state, setState] = useState('idle');
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('access_key', WEB3FORMS_KEY);
    data.append('subject', 'New enquiry from buildwithsahil');
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setState('success');
    } catch {
      setState('error');
    }
  };
  return (
    <section className="bx bx--form" id="enquiry">
      <div className="container bx__narrow">
        <h2>Tell me your problem</h2>
        <p className="bx__sub">I reply by email within 24 hours.</p>
        <form onSubmit={submit} className="bx__form">
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>What do you need?<textarea name="message" rows="4" required /></label>
          <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
          <button className="new-button" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
          <p role="status">
            {state === 'success' && 'Enquiry sent. I will reply soon.'}
            {state === 'error' && <>Could not send. Please email <a href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
          </p>
        </form>
      </div>
    </section>
  );
}
