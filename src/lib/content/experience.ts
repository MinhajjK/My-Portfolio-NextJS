import { ExperienceSectionType } from '@/lib/types/sections';

export const experienceSection: ExperienceSectionType = {
  title: "where i've worked",
  experiences: [
    {
      company: 'ClaimCore',
      companyUrl: 'http://accura-core.vercel.app',
      role: 'Full Stack Developer',
      started: 'July 2025',
      upto: 'Present',
      tasks: [
        'Built real-time notifications and note-taking features using WebSockets, creating smooth user interactions.',
        'Developed complete claim management system with create, read, update, and delete functionality plus reporting tools.',
        'Created secure API endpoints with proper data validation to ensure reliable platform performance.',
        'Designed responsive frontend screens that work seamlessly with backend services.',
      ],
    },
  ],
};
