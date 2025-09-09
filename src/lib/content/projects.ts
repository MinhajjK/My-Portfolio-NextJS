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
      name: 'FindIt – Lost and Found System',
      url: 'https://github.com/MinhajjK/findit_final',
      repo: 'https://github.com/MinhajjK/findit_final',
      img: '/lost-and-found.png',
      year: 2025,
      tags: ['React Native', 'Node.js', 'MongoDB', 'Google Maps API'],
    },
   
   
  ],
};
