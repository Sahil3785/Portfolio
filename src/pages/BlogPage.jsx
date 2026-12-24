import { Link } from '../lib/router';

export default function BlogPage() {
  return (
    <div className="portfolio-page blog-page">
      <header className="phead"><div className="container phead__inner"><div className="phead__copy">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span className="crumbs__wire" aria-hidden="true" /><span aria-current="page">Blog</span></nav>
        <h1 className="phead__title">Ideas for better business systems.</h1>
        <p className="lede phead__lede">Practical notes on client portals, CRMs, business websites and automation for small teams.</p>
      </div></div></header>
      <section className="container blog-page__body"><span className="portfolio-eyebrow">ARTICLES</span><h2>Guides are being prepared.</h2><p>The first articles will focus on choosing the right tools, improving everyday workflows and making business systems easier to manage.</p><Link to="/contact" className="btn btn--primary">Ask a project question</Link></section>
    </div>
  );
}
