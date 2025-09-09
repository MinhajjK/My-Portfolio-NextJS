import { SkillsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

export const skillsSection: SkillsSectionType = {
  title: 'what i do',
  skills: [
    {
      id: getId(),
      title: 'full stack development',
      // animation lottie file: https://lottiefiles.com/
      lottie: {
        light: '/lotties/frontend.json',
        dark: '/lotties/frontend-dark.json',
      },
      points: [
        'Building full‑stack web apps with Next.js (TypeScript), TailwindCSS, and ShadCN.',
        'Designing RESTful APIs with Express and securing endpoints with validation and JWT.',
        'Developing scalable services in Node.js with relational and NoSQL databases.',
        'Creating cross‑platform mobile apps with React Native and Expo.',
      ],
      softwareSkills: [
        { name: 'html-5', icon: 'vscode-icons:file-type-html' },
        { name: 'CSS-3', icon: 'vscode-icons:file-type-css' },
        { name: 'javaScript', icon: 'vscode-icons:file-type-js-official' },
        { name: 'typeScript', icon: 'vscode-icons:file-type-typescript-official' },
        { name: 'nodejs', icon: 'logos:nodejs-icon' },
        { name: 'reactjs', icon: 'logos:react' },
        { name: 'nextjs', icon: 'logos:nextjs-icon' },
        { name: 'tailwindcss', icon: 'logos:tailwindcss-icon' },
        { name: 'mongoDB', icon: 'logos:mongodb-icon' },
        { name: 'django', icon: 'logos:django-icon' },
        { name: 'flask', icon: 'logos:flask' },
        { name: 'AWS', icon: 'logos:aws' }, // AWS (updated AWS icon)
        { name: 'docker', icon: 'logos:docker-icon' }, // Docker for containerization
        { name: 'postgresql', icon: 'logos:postgresql' }, // PostgreSQL for database
      ],
    },
  ],
};
