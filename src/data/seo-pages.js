import { projects } from './content';

export const serviceLandingPages = [
  {
    path: '/client-portal-development', slug: 'client-portal-development', serviceId: 'nocode',
    label: 'Client portal development', title: 'Client Portal Development for Businesses | Sahil',
    description: 'Plan a secure client portal for files, requests, account updates and self-service workflows. Built with Softr, Airtable or custom code.',
    intro: 'Give customers one dependable place to find the information and actions they need, without searching through long email threads or asking your team for every update.',
    bestFor: 'Service businesses, schools and teams that share documents, collect requests, publish updates or coordinate work with customers.',
    challenges: ['Customers cannot tell which file or update is current.', 'Requests arrive through email, calls and messaging apps.', 'Staff repeatedly answer the same status questions.', 'Different users need different information and permissions.'],
    capabilities: ['Sign-in and role-based access for clients, staff and administrators.', 'Personal dashboards for requests, records, documents and status updates.', 'Forms and structured request intake with clear ownership.', 'Notifications and workflow automation for important changes.', 'Responsive layouts that work on phones, tablets and desktops.'],
    approach: ['Map the client journey, user roles and information each role may access.', 'Design the data structure and portal screens around real tasks.', 'Connect forms, records and notifications to the chosen backend.', 'Test permissions and key journeys, then hand over an editable system.'],
    tools: ['Softr', 'Airtable', 'Supabase', 'n8n', 'Make.com', 'REST APIs'],
    relatedSlugs: ['asha-deep-school-portal', 'company-crm'],
    faqs: [
      ['Can clients see only their own information?', 'Yes. Access rules are planned around user roles and record ownership, then tested before launch. The exact controls depend on the selected platform and data model.'],
      ['Can a portal connect to our existing tools?', 'Often. Existing spreadsheets, databases, CRMs and forms can be connected where their APIs or supported integrations allow it.'],
      ['Can our team update portal content after launch?', 'The build can use editable data tables and no-code controls so authorised staff can maintain routine information without changing code.'],
    ],
  },
  {
    path: '/custom-crm', slug: 'custom-crm', serviceId: 'crm',
    label: 'Custom CRM development', title: 'Custom CRM Development for Growing Teams | Sahil',
    description: 'Custom CRM dashboards for lead pipelines, customer records, tasks and team operations, shaped around the way your business sells and works.',
    intro: 'A CRM should reflect your actual sales and service process. Build a workspace around your stages, fields, responsibilities and reports instead of forcing the team into a generic template.',
    bestFor: 'Small and growing teams managing enquiries, follow-ups, customer records and internal hand-offs across spreadsheets or disconnected apps.',
    challenges: ['Leads are spread across forms, inboxes and spreadsheets.', 'Follow-ups depend on someone remembering to do them.', 'Managers cannot easily see ownership or pipeline status.', 'Customer information is duplicated between tools.'],
    capabilities: ['Custom lead and opportunity stages with clear ownership.', 'Customer profiles, notes, call logs and interaction history.', 'Tasks, reminders and follow-up workflows.', 'Role-based workspaces for administrators, managers and team members.', 'Dashboards for pipeline visibility and operational tracking.'],
    approach: ['Document how enquiries enter, move through the pipeline and become customers.', 'Define records, relationships, roles and the fields the team actually needs.', 'Build the CRM interface and connect automations or external tools.', 'Test real team workflows and prepare a practical handover.'],
    tools: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Airtable', 'n8n', 'Make.com'],
    relatedSlugs: ['company-crm', 'quotation-generator'],
    faqs: [
      ['Can the CRM match our existing sales stages?', 'Yes. Stages, required fields and ownership rules are defined around your process before the interface is built.'],
      ['Can different employees have different access?', 'Yes. Roles and permissions can separate administrator, manager and employee views, subject to the chosen platform and data model.'],
      ['Can we migrate spreadsheet data?', 'Existing data can usually be imported after its structure, quality and field mapping are reviewed. Cleanup may be needed first.'],
    ],
  },
  {
    path: '/business-automation', slug: 'business-automation', serviceId: 'automation',
    label: 'Business automation', title: 'Business Process & Workflow Automation | Sahil',
    description: 'Connect forms, CRMs, databases and messaging tools with n8n, Make.com, APIs and webhooks to reduce repetitive business administration.',
    intro: 'Connect the steps between the tools your team already uses. Automations can capture an event, validate its data, update the right system and alert a person when attention is needed.',
    bestFor: 'Businesses that repeatedly copy information, chase updates, prepare routine documents or move records between apps.',
    challenges: ['The same information is entered into multiple systems.', 'Enquiries and requests wait in inboxes for manual routing.', 'Routine reports or documents take repeated effort.', 'Failed integrations are difficult to notice and troubleshoot.'],
    capabilities: ['Form-to-CRM lead capture, assignment and notifications.', 'Data synchronisation between Airtable, Supabase and connected apps.', 'Email and messaging workflows for confirmations and follow-ups.', 'Scheduled jobs, document generation and recurring operations.', 'Validation, error handling, retries and alerts for failed runs.'],
    approach: ['Trace the current process, triggers, systems and exceptions.', 'Choose the right integration method: native connector, API or webhook.', 'Build the workflow with validation, logging and failure handling.', 'Test normal and failure scenarios, monitor runs and document ownership.'],
    tools: ['n8n', 'Make.com', 'trigger.dev', 'REST APIs', 'Webhooks', 'Airtable', 'Supabase'],
    relatedSlugs: ['ai-lead-system', 'workflow-engine', 'call-log-sync', 'quotation-generator'],
    faqs: [
      ['Do you need to replace our existing software?', 'No. The first option is usually to connect the tools already in use, provided they expose suitable integrations or APIs.'],
      ['What happens when an automation fails?', 'Workflows can validate inputs, retry recoverable failures and send alerts or logs for cases that need a person.'],
      ['Can AI be part of a workflow?', 'Yes, where it adds a useful step such as classifying an enquiry or drafting content. Important decisions should have clear review and fallback rules.'],
    ],
  },
  {
    path: '/business-websites', slug: 'business-websites', serviceId: 'websites',
    label: 'Business websites', title: 'Business Website Design & Development | Sahil',
    description: 'Responsive business websites with clear messaging, useful calls to action, enquiry forms and a search-friendly page structure.',
    intro: 'Turn your website into a clear first step for potential customers. Explain what you offer, who you help and how to get in touch, with a site that works across screen sizes.',
    bestFor: 'Local businesses, service providers, schools and growing companies that need a credible online presence and a clear route from visit to enquiry.',
    challenges: ['Visitors cannot quickly understand the service or next step.', 'The website is difficult to update or use on mobile.', 'Enquiries arrive without enough context to respond well.', 'Important services have no dedicated pages to explain them.'],
    capabilities: ['Responsive page layouts and clear information hierarchy.', 'Service pages, project or portfolio sections and contact paths.', 'Enquiry forms connected to email, CRM or automation tools.', 'Page titles, descriptions, canonical URLs and structured content.', 'CMS or no-code editing options where ongoing updates are expected.'],
    approach: ['Clarify the audience, offer, key pages and desired enquiry action.', 'Plan page structure, content hierarchy and visual direction.', 'Build in Framer, Squarespace or a custom React/Next.js setup.', 'Test mobile layouts, forms, metadata and launch essentials.'],
    tools: ['Framer', 'Squarespace', 'React', 'Next.js', 'Shopify', 'HTML', 'CSS'],
    relatedSlugs: ['asha-deep-school-portal'],
    faqs: [
      ['Can I update the website myself?', 'Yes. Framer or Squarespace can suit teams that want visual editing. A custom build can also be connected to an appropriate content system.'],
      ['Will the website rank on Google?', 'The build can follow technical and on-page SEO fundamentals, but rankings depend on competition, content quality, authority, location and ongoing work. No ranking position can be guaranteed.'],
      ['Can the contact form send enquiries to our CRM?', 'Yes, when the CRM or automation platform provides a supported integration, API or webhook route.'],
    ],
  },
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
    title: `${project.title} — ${project.projectType || 'Project'} | Sahil`,
    description: `${project.projectType || 'Project'}: ${project.desc}`,
    project,
  };
}

export function seoPageFor(path, basePages = []) {
  return basePages.find((page) => page.path === path)
    || serviceLandingPages.find((page) => page.path === path)
    || (path === blogPage.path ? blogPage : null)
    || projectPageFor(path);
}
