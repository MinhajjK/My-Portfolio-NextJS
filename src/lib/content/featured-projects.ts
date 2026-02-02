import { FeaturedProjectsSectionType } from '@/lib/types/sections';
//import { getId } from '@/lib/utils/helper';

const featuredProjectsSection: FeaturedProjectsSectionType = {
  title: "projects i've worked on",
  projects: [
    {
      id: '1',
      name: 'BookMyStay – Rental Booking Platform',
      description:
        'Full‑stack rental platform with Django + MySQL backend and responsive Next.js frontend. Integrated secure Google login and deployed on AWS.',
      tasks:
        'Built a full‑stack rental platform with scalable backend and responsive UI. Integrated Google login and deployed on AWS (EC2, S3, RDS). Improved API performance by 20% through query optimizations.',
      url: 'https://bookmystay.com.pk/',
      img: '/bookmystay.png',
      tags: ['Next.js', 'Django', 'AWS', 'MySQL'],
    },
    {
      id: '2',
      name: 'AccuraCore: Full-Stack Enterprise Claims & Workflow ERP',
      description:
        'Comprehensive SaaS platform for insurance and property restoration with Next.js frontend and modular Node.js/Express backend. Automates business processes from claim intake to financial close-out.',
      tasks:
        'Built dynamic Next.js frontend with SSR and client-side hydration for fast, responsive dashboard. Engineered decoupled RESTful API with multi-tenant data, job scheduling, and contact management. Integrated Socket.io for live notifications and Azure Blob Storage for document and image management. Developed custom orchestration for background tasks, automated reminders, and status-driven workflows. Implemented JWT authentication, role-based access control, and activity logging for security and auditability.',
      url: 'https://app.accuracore.com',
      img: '/accuracore.png',
      tags: ['Next.js', 'Node.js', 'Express', 'Socket.io', 'Azure Blob Storage', 'JWT'],
    },
    {
      id: '3',
      name: 'Simply CRM – NexCore ERP & Operations Suite',
      description:
        'High-performance ERP platform for centralizing complex business workflows. PHP RESTful API backend with React 18 SPA frontend. Focus on scalability, business logic, and architectural complexity.',
      tasks:
        'Engineered ERP with PHP REST API and React 18 SPA. Implemented ApexCharts for data visualization and FullCalendar for resource scheduling. Built CRM, Project Management (Kanban/Gantt), and User Discovery modules with Redux Toolkit and React Query for state management and data synchronization.',
      url: '#',
      img: '/simply.png',
      tags: ['React', 'PHP', 'Redux Toolkit', 'React Query', 'ApexCharts', 'FullCalendar'],
    },
    {
      id: '4',
      name: 'FindIt – Lost and Found System',
      description:
        'Mobile app for reporting and finding lost items using map‑based search and AI‑powered visual search.',
      tasks:
        'Developed a full‑stack mobile app with React Native and Node.js/Express backend. Integrated JWT auth, MongoDB, map‑based search, and AI features for image recognition and visual search.',
      url: 'https://github.com/MinhajjK/findit_final',
      img: '/lost-and-found.png',
      videoWebm: '/findit.webm',
      tags: ['React Native', 'Node.js', 'MongoDB', 'Google Maps API'],
    },
  ],
};

export default featuredProjectsSection;
