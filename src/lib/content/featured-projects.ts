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
