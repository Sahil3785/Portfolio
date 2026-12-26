// Edit prices and inclusions here.
export const plans = [
  { service: 'websites', name: 'Website', tiers: [
    { name: 'Starter', price: '₹12,000', items: ['1 landing page', 'Mobile friendly', 'Enquiry form to your email'] },
    { name: 'Growth', price: '₹28,000', items: ['5–7 pages', 'Basic SEO setup', 'You can edit content'] },
    { name: 'Pro', price: '₹60,000+', items: ['Online store or custom build', 'Payments and integrations', 'Advanced features'] },
  ] },
  { service: 'automation', name: 'Automation', tiers: [
    { name: 'Starter', price: '₹8,000', items: ['1 workflow', 'Email alerts', 'Handover notes'] },
    { name: 'Growth', price: '₹25,000', items: ['Up to 3 workflows', 'CRM or sheet sync', 'Retries and error alerts'] },
    { name: 'Pro', price: '₹60,000+', items: ['End-to-end process', 'WhatsApp or AI steps', 'Monitoring and logs'] },
  ] },
  { service: 'nocode', name: 'CRM / Portal', tiers: [
    { name: 'Starter', price: '₹20,000', items: ['1 user role', 'Core records and screens', 'Team walkthrough'] },
    { name: 'Growth', price: '₹45,000', items: ['Up to 3 user roles', 'Dashboard', 'Automated notifications'] },
    { name: 'Pro', price: '₹90,000+', items: ['Custom system', 'Integrations', 'Advanced permissions'] },
  ] },
];

export const terms = {
  Starter: '1 revision · 7 days support · about 1 week',
  Growth: '2 revisions · 30 days support · 2–3 weeks',
  Pro: '3 revisions · 60 days support · 4+ weeks',
};
