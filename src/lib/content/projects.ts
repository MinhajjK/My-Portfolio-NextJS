import { ProjectsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

export const projectsSection: ProjectsSectionType = {
  title: 'my projects',
  projects: [
    {
      id: getId(),
      name: 'BookMyStay – Rental Booking Platform',
      url: 'https://bookmystay.com.pk/',
      repo: '',
      img: '/bookmystay.png',
      year: 2025,
      tags: ['Next.js', 'Django', 'Supabase', 'AWS', 'MySQL'],
    },
    {
      id: getId(),
      name: 'AccuraCore: Full-Stack Enterprise Claims & Workflow ERP',
      url: 'https://app.accuracore.com',
      repo: '',
      img: '/accuracore.png',
      year: 2025,
      tags: ['Next.js', 'Node.js', 'Express', 'Socket.io', 'Azure Blob Storage', 'JWT'],
    },
    {
      id: getId(),
      name: 'Simply CRM – NexCore ERP & Operations Suite',
      url: '#',
      repo: '',
      img: '/simply.png',
      year: 2025,
      tags: ['React', 'PHP', 'Redux Toolkit', 'React Query', 'ApexCharts', 'FullCalendar'],
    },
    {
      id: getId(),
      name: 'FindIt – Lost and Found System',
      url: 'https://github.com/MinhajjK/findit_final',
      repo: 'https://github.com/MinhajjK/findit_final',
      img: '/lost-and-found.png',
      year: 2025,
      tags: ['React Native', 'Node.js', 'MongoDB', 'Google Maps API'],
    },
  ],
};
