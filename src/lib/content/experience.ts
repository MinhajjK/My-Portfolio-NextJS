import { ExperienceSectionType } from '@/lib/types/sections';

export const experienceSection: ExperienceSectionType = {
  title: "where i've worked",
  experiences: [
    {
      company: 'sparX',
      companyUrl: 'https://app.accuracore.com',
      role: 'Full Stack Developer',
      started: 'July 2025',
      upto: 'Present',
      tasks: [
        'Built AccuraCore, a full-stack enterprise claims & workflow ERP for insurance and property restoration.',
        'Implemented real-time notifications and note-taking using WebSockets; developed claim management with CRUD and reporting.',
        'Created secure API endpoints with validation; designed responsive Next.js frontend with Socket.io and Azure Blob Storage.',
        'Implemented JWT auth, RBAC, and activity logging for security and auditability.',
      ],
    },
    {
      company: 'NexCore',
      companyUrl: '#',
      role: 'Frontend Developer',
      started: 'August 2025',
      upto: 'Present',
      tasks: [
        'Built Simply CRM (NexCore ERP & Operations Suite) – React 18 SPA with PHP REST API backend.',
        'Implemented data visualization with ApexCharts and multi-view resource scheduling with FullCalendar.',
        'Managed state with Redux Toolkit and React Query across CRM, Kanban/Gantt project management, and User Discovery modules.',
      ],
    },
  ],
};
