// Everything the page says lives here, so copy can change without touching a component.

export const author = {
  name: 'Minhaj Khalil',
  email: 'minhajkhalil680@gmail.com',
  github: 'https://github.com/MinhajjK',
  linkedin: 'https://www.linkedin.com/in/minhaj-khalil/',
  resume: '/Minhaj_CV.pdf',
};

export const seo = {
  title: 'Minhaj Khalil | Full-stack engineer for business software',
  description:
    'Minhaj Khalil builds complete business software: marketing sites, operations dashboards, APIs and mobile apps. Work includes Ironamber Consulting Engineers and the AccuraCore claims ERP.',
  url: 'https://mordred613.netlify.app',
  image: '/work/ironamber-site.webp',
};

/* ---------- Hero ---------- */

export const hero = {
  firstName: 'Minhaj',
  lastName: 'Khalil',
  role: 'Full-stack engineer',
  intro:
    'I design and build the software a business runs on, from the website that brings customers in to the dashboard, API and mobile app behind it.',
  status: 'Open to new projects',
  recent: [
    { name: 'Ironamber', href: '#ironamber' },
    { name: 'AccuraCore', href: '#accuracore' },
  ],
  portrait: '/work/portrait.webp',
  // A transparent cut-out of the portrait (an AI studio edit of the original photo). When set, the hero shows it.
  portraitCutout: '/work/portrait-cutout.webp',
};

export const statement =
  'I build complete business software. The website that wins the work, the dashboard that runs it, and the API and mobile app behind both, designed, built and shipped end to end.';

export const facts = [
  {
    value: '5',
    label: 'products built, from the first screen to the database',
  },
  {
    value: '4',
    label: 'layers I build: website, dashboard, API and mobile app',
  },
  {
    value: '3',
    label: 'countries I have built for: Australia, the US and Pakistan',
  },
];

export const marquee = [
  'Marketing websites',
  'Operations dashboards',
  'APIs and integrations',
  'Mobile apps',
  'Next.js',
  'Node.js',
  'PostgreSQL',
  'Flutter',
  'React Native',
];

export const services = [
  {
    name: 'Marketing websites',
    body: 'Fast, responsive sites that explain what you do and bring the enquiry in, with forms that actually reach your team.',
    stack: 'Next.js, TypeScript, Vercel',
  },
  {
    name: 'Operations dashboards',
    body: 'The internal tool your team runs the business on: jobs, pipelines, calendars, approvals, permissions and reports.',
    stack: 'Next.js, React, TanStack Query',
  },
  {
    name: 'APIs and integrations',
    body: 'The back end that holds it together, and the connections to the tools you already pay for, like QuickBooks and email.',
    stack: 'Node.js, Express, PostgreSQL, MySQL',
  },
  {
    name: 'Mobile apps',
    body: 'Apps for the people who work away from a desk, signed in against the same system as everyone else.',
    stack: 'Flutter, React Native',
  },
];

/* ---------- Projects, each with its real screens ---------- */

export type Diagram = { name: string; note: string }[];

export type Screen = {
  id: string;
  name: string;
  /** Short label beside the screen's name: a URL, a module, a technology. */
  tag: string;
  body: string;
  img?: string;
  alt?: string;
  phone?: boolean;
  video?: string;
  poster?: string;
  /** No public screen: drawn from the real architecture instead. */
  diagram?: Diagram;
};

export type Project = {
  id: string;
  name: string;
  /** What it is, in a few words. */
  summary: string;
  /** The screens shown on the project's card, by id. */
  cover: string[];
  client: string;
  role: string;
  years: string;
  intro: string;
  stack: string;
  links: { label: string; href: string }[];
  screens: Screen[];
};

export const projects: Project[] = [
  {
    id: 'ironamber',
    name: 'Ironamber',
    summary: 'Landing page, operations dashboard, API and field app',
    cover: ['ia-site', 'ia-ops', 'ia-phone'],
    client: 'Ironamber Consulting Engineers, Queensland',
    role: 'Design and full-stack build',
    years: '2026',
    intro:
      'A forensic engineering firm that writes causation reports for insurers. I built the whole business: the public website that brings jobs in, Ironamber Operations where the team runs them, the API behind both, and a field app for inspectors.',
    stack:
      'Next.js 16, React 19, TypeScript, Mantine, Node.js, Express, PostgreSQL, Flutter',
    links: [
      { label: 'ironambereng.com', href: 'https://ironambereng.com' },
      {
        label: 'Ironamber Operations sign-in',
        href: 'https://app.ironambereng.com',
      },
    ],
    screens: [
      {
        id: 'ia-site',
        name: 'Public website',
        tag: 'ironambereng.com',
        body: 'Nine services grouped by the moment a client needs them, and an enquiry form that checks every field, takes attachments, limits repeat sends and issues a reference number by email.',
        img: '/work/ironamber-site.webp',
        alt: 'The Ironamber Consulting Engineers website, first screen',
      },
      {
        id: 'ia-damage',
        name: 'Damage types',
        tag: 'Site section',
        body: 'Fire, flood, cyclone, earthquake, concrete failure and tree impact, each with the question an insurer actually asks and a button to request a report.',
        img: '/work/ironamber-damage.webp',
        alt: 'The damage-type carousel on ironambereng.com, showing fire',
      },
      {
        id: 'ia-phone',
        name: 'On a phone',
        tag: 'Responsive',
        body: 'The same site composed again for a phone: the badge, the call to action and the 24-hour promise on the first screen.',
        img: '/work/ironamber-phone.webp',
        alt: 'The Ironamber website on a phone',
        phone: true,
      },
      {
        id: 'ia-ops',
        name: 'Operations dashboard',
        tag: 'app.ironambereng.com',
        body: 'Ironamber Operations, the platform the team runs on: jobs, clients, sites, timesheets and role-based permissions, with completed inspections, scores and flags on the first screen.',
        img: '/work/ironamber-ops-dashboard.webp',
        alt: 'The Ironamber Operations dashboard',
      },
      {
        id: 'ia-templates',
        name: 'Inspection builder',
        tag: 'Templates',
        body: 'Inspection templates built from sections and questions, with required fields, scoring and sign-off approval, versioned on every publish.',
        img: '/work/ironamber-ops-templates.webp',
        alt: 'The inspection template builder in Ironamber Operations',
      },
      {
        id: 'ia-inspections',
        name: 'Inspections',
        tag: 'Scored and flagged',
        body: 'Every inspection linked to its job, scored and flagged, with its report generated on the server.',
        img: '/work/ironamber-ops-inspections.webp',
        alt: 'The inspections table in Ironamber Operations',
      },
      {
        id: 'ia-calendar',
        name: 'Calendar',
        tag: 'Four views',
        body: 'Jobs and inspections in list, month, timeline and agenda views, with overdue work marked where the team will see it.',
        img: '/work/ironamber-ops-calendar.webp',
        alt: 'The calendar in Ironamber Operations, list view',
      },
      {
        id: 'ia-api',
        name: 'API',
        tag: 'Node.js, PostgreSQL',
        body: 'One API serves the site, the dashboard and the app: Express over PostgreSQL, background jobs on pg-boss, PDF reports rendered with Puppeteer, files on S3 and live updates over Socket.io.',
        diagram: [
          {
            name: 'Website, dashboard, field app',
            note: 'every client of the API',
          },
          { name: 'Ironamber API', note: 'Express, Joi validation, JWT' },
          { name: 'PostgreSQL', note: 'Knex and Objection models' },
          { name: 'pg-boss, Puppeteer, S3', note: 'jobs, PDF reports, files' },
        ],
      },
      {
        id: 'ia-app',
        name: 'Field app',
        tag: 'Flutter',
        body: 'A Flutter app that takes the inspection templates out to inspectors on site, signing in against the same API with tokens kept in the device keystore.',
        diagram: [
          { name: 'Inspector on site', note: 'Android and iOS' },
          { name: 'Ironamber field app', note: 'Flutter' },
          { name: 'Ironamber API', note: 'same sign-in, same templates' },
          {
            name: 'Ironamber Operations',
            note: 'the result, on the dashboard',
          },
        ],
      },
    ],
  },
  {
    id: 'accuracore',
    name: 'AccuraCore',
    summary: 'Claims and workflow ERP',
    cover: ['ac-contacts', 'ac-record'],
    client: 'sparX, for insurance and property restoration companies',
    role: 'Full-stack developer',
    years: '2025 to now',
    intro:
      'A multi-tenant claims and workflow ERP that takes a job from first contact to financial close-out. I work across the Next.js app, the Express API and the services around it.',
    stack:
      'Next.js, Node.js, Express, MySQL, Socket.io, Azure Blob Storage, Azure Service Bus, SendGrid',
    links: [
      { label: 'app.accuracore.com', href: 'https://app.accuracore.com' },
    ],
    screens: [
      {
        id: 'ac-contacts',
        name: 'Contacts and pipelines',
        tag: 'Every contact type',
        body: 'Leads, clients, vendors, adjusters and subcontractors in one table, each moving through its own pipeline with a days-in-status counter.',
        img: '/work/accuracore-contacts.webp',
        alt: 'AccuraCore contacts table with types, statuses and days in status',
      },
      {
        id: 'ac-record',
        name: 'Record history',
        tag: 'Activity log',
        body: 'Each record keeps every status change and edit, notes with @mentions, and its jobs, tasks, work orders and files.',
        img: '/work/accuracore-record.webp',
        alt: 'An AccuraCore contact record showing the activity log',
      },
      {
        id: 'ac-jobs',
        name: 'Jobs and work orders',
        tag: 'Assignments',
        body: 'Jobs tied to contacts and workflows, with assignees and statuses that change inline from the table.',
        img: '/work/accuracore-jobs.webp',
        alt: 'AccuraCore jobs table with workflows and statuses',
      },
      {
        id: 'ac-workflows',
        name: 'Custom workflows',
        tag: 'Per company',
        body: 'Each company defines its own pipelines and statuses for contacts, jobs and work orders, without a code change.',
        img: '/work/accuracore-workflows.webp',
        alt: 'AccuraCore workflow settings listing pipelines and their statuses',
      },
      {
        id: 'ac-automation',
        name: 'Automation',
        tag: 'Event and time triggers',
        body: 'Rules that fire on a record event or a timer, then send email, create tasks or move a status.',
        img: '/work/accuracore-automation.webp',
        alt: 'AccuraCore workflow automation list with triggers',
      },
      {
        id: 'ac-bi',
        name: 'Business intelligence',
        tag: 'KPI dashboards',
        body: 'Saved reports across contacts, jobs, claims, tasks and finances, combined into dashboards of KPIs.',
        img: '/work/accuracore-bi.webp',
        alt: 'AccuraCore business intelligence page',
      },
      {
        id: 'ac-calendar',
        name: 'Calendar',
        tag: 'Tasks and jobs',
        body: 'Meetings, tasks and jobs on one calendar, filtered by type and by who is assigned.',
        img: '/work/accuracore-calendar.webp',
        alt: 'AccuraCore month calendar with tasks',
      },
      {
        id: 'ac-quickbooks',
        name: 'QuickBooks sync',
        tag: 'Azure Service Bus',
        body: 'Contacts, invoices, payments and products sync one way to QuickBooks Online through queues and a separate consumer, so a save never waits on QuickBooks.',
        diagram: [
          { name: 'AccuraCore API', note: 'contacts, finances, catalog saves' },
          {
            name: 'Azure Service Bus',
            note: 'qb_customer, qb_financial, qb_cp_catalog',
          },
          { name: 'QuickBooks consumer', note: 'separate service, retries' },
          { name: 'QuickBooks Online', note: 'customers, invoices, payments' },
        ],
      },
    ],
  },
  {
    id: 'simply',
    name: 'Simply CRM',
    summary: 'ERP and operations suite',
    cover: ['sc-boards'],
    client: 'NexCore',
    role: 'Front-end developer',
    years: '2025',
    intro:
      'An ERP that pulls a company’s sales, projects and support into one place. I build the React 18 front end over a PHP REST API.',
    stack:
      'React 18, Redux Toolkit, React Query, ApexCharts, FullCalendar, PHP REST API',
    links: [],
    screens: [
      {
        id: 'sc-boards',
        name: 'Deal boards',
        tag: 'CRM',
        body: 'Deals, Kanban and Gantt project views, scheduling with FullCalendar and charts with ApexCharts, kept in sync by Redux Toolkit and React Query.',
        img: '/work/simply-crm.webp',
        alt: 'Simply CRM deals board',
      },
    ],
  },
  {
    id: 'bookmystay',
    name: 'Bookmystay',
    summary: 'Rental booking platform',
    cover: ['bm-home', 'bm-listings'],
    client: 'Rental platform, Pakistan',
    role: 'Full-stack build',
    years: '2025',
    intro:
      'Short-stay rentals searched by city, dates and rooms. A Next.js front end over a Django and MySQL back end, with Google sign-in, deployed on AWS.',
    stack: 'Next.js, Django, MySQL, AWS (EC2, S3, RDS)',
    links: [{ label: 'bookmystay.com.pk', href: 'https://bookmystay.com.pk/' }],
    screens: [
      {
        id: 'bm-home',
        name: 'Search',
        tag: 'Home',
        body: 'Where, check-in, check-out and rooms on the first screen, over a photograph of a real stay.',
        img: '/work/bookmystay-home.webp',
        alt: 'Bookmystay home page with the stay search',
      },
      {
        id: 'bm-listings',
        name: 'Listings',
        tag: 'Islamabad',
        body: 'Apartments with price per night, rooms and host. Query work on the API cut its response times by about a fifth.',
        img: '/work/bookmystay-listings.webp',
        alt: 'Bookmystay listings of apartments in Islamabad',
      },
    ],
  },
  {
    id: 'findit',
    name: 'FindIt',
    summary: 'Lost-and-found mobile app',
    cover: ['fi-app'],
    client: 'Lost-and-found mobile app',
    role: 'Full-stack build',
    years: '2025',
    intro:
      'Report something lost or found, and the app matches the two by place on a map and by comparing photos of the items.',
    stack: 'React Native, Node.js, Express, MongoDB, Google Maps',
    links: [
      {
        label: 'Code on GitHub',
        href: 'https://github.com/MinhajjK/findit_final',
      },
    ],
    screens: [
      {
        id: 'fi-app',
        name: 'The app',
        tag: 'Screen recording',
        body: 'Quick actions to report a lost or found item, recent activity with pending matches, and messages between the two people.',
        video: '/findit.mp4',
        poster: '/work/findit-poster.webp',
        phone: true,
      },
    ],
  },
];

/* ---------- The project brief in the contact section ---------- */

export const briefNeeds = [
  {
    id: 'site',
    label: 'Marketing website',
    stack: 'Next.js, TypeScript, Vercel',
    shipped:
      'ironambereng.com, with an enquiry form that takes attachments, issues a reference number and emails the team.',
  },
  {
    id: 'dashboard',
    label: 'Operations dashboard',
    stack: 'Next.js, React, TanStack Query',
    shipped:
      'Ironamber Operations and AccuraCore: jobs, pipelines, calendars, inspection templates and role-based permissions.',
  },
  {
    id: 'api',
    label: 'API and integrations',
    stack: 'Node.js, Express, PostgreSQL or MySQL',
    shipped:
      "AccuraCore's API: 50 modules, QuickBooks sync over Azure Service Bus, live notifications over Socket.io.",
  },
  {
    id: 'mobile',
    label: 'Mobile app',
    stack: 'Flutter or React Native',
    shipped:
      'The Ironamber field app for inspectors on site, and FindIt, a lost-and-found app with map search.',
  },
] as const;

/* ---------- About ---------- */

export const about = {
  heading: 'About me',
  lead: 'I’m a full-stack engineer with a BS in Computer Science from FAST NUCES. I like the unglamorous middle of a business: the jobs, statuses, approvals and invoices that people otherwise chase by email.',
  body: 'I work from the database up to the screen, and I stay on a product after launch. Most of my work is for companies in Australia and the US, across their time zones.',
  experience: [
    {
      company: 'sparX',
      role: 'Full-stack developer',
      dates: 'July 2025 to now',
      points:
        'AccuraCore: the Next.js app, the Express API, real-time notes and notifications, file storage on Azure, and sign-in with role-based permissions and an activity log.',
    },
    {
      company: 'NexCore',
      role: 'Front-end developer',
      dates: 'August 2025 to now',
      points:
        'Simply CRM: a React 18 single-page app over a PHP API, with CRM, Kanban and Gantt project management and user discovery modules.',
    },
  ],
  tools: [
    {
      group: 'Front end',
      items: 'Next.js, React, TypeScript, Tailwind, Mantine',
    },
    {
      group: 'Back end',
      items: 'Node.js, Express, Django, Flask, REST, Socket.io',
    },
    { group: 'Data', items: 'PostgreSQL, MySQL, MongoDB, Knex, Objection' },
    { group: 'Mobile', items: 'Flutter, React Native, Expo' },
    { group: 'Cloud', items: 'AWS, Azure, Vercel, Docker' },
  ],
};

/* ---------- Contact ---------- */

export const contact = {
  heading: 'Let’s build it',
  sentence: 'Tell me what your business runs on, and what keeps breaking.',
  where: 'Pakistan, working to Australian and US hours',
};
