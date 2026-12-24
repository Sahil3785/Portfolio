import { projects } from './content';

export const serviceLandingPages = [
  { path: '/client-portal-development', slug: 'client-portal-development', serviceId: 'nocode', label: 'Client portal development', title: 'Client Portal Development | Sahil', description: 'Client portals that give customers a clear place to access updates, files, requests and account information.' },
  { path: '/custom-crm', slug: 'custom-crm', serviceId: 'crm', label: 'Custom CRM development', title: 'Custom CRM Development | Sahil', description: 'Custom CRM systems to organise leads, customer records, team activity and business workflows.' },
  { path: '/business-automation', slug: 'business-automation', serviceId: 'automation', label: 'Business automation', title: 'Business Automation Services | Sahil', description: 'Business workflow automation that connects forms, CRMs, databases and communication tools.' },
  { path: '/business-websites', slug: 'business-websites', serviceId: 'websites', label: 'Business websites', title: 'Business Website Development | Sahil', description: 'Clear, responsive business websites built to explain your offer and turn visits into enquiries.' },
];

export const blogPage = {
  path: '/blog',
  label: 'Blog',
  title: 'Business Systems & Automation Blog | Sahil',
  description: 'Practical guides to client portals, CRM systems, business websites and workflow automation for small businesses.',
};

export const projectSlug = (project) =>
  project.slug || project.title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function projectPageFor(path) {
  const prefix = '/work/';
  if (!path.startsWith(prefix)) return null;
  const slug = path.slice(prefix.length).replace(/\/$/, '');
  const project = projects.find((item) => projectSlug(item) === slug);
  if (!project) return null;
  return {
    path,
    label: project.title,
    title: `${project.title} — Project Case Study | Sahil`,
    description: project.desc,
    project,
  };
}

export function seoPageFor(path, basePages = []) {
  return basePages.find((page) => page.path === path)
    || serviceLandingPages.find((page) => page.path === path)
    || (path === blogPage.path ? blogPage : null)
    || projectPageFor(path);
}
