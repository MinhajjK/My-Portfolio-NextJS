import { HeroSectionType } from '@/lib/types/sections';
import { resumeFileName } from '@/lib/utils/config';

export const heroSection: HeroSectionType = {
  subtitle: 'Hi, my name is',
  title: 'Minhaj Khalil.',
  tagline: 'Full‑Stack Developer — Next.js, Node.js/Express, React Native',
  description:
    "Full-Stack Developer with expertise in building scalable web and mobile applications using Next.js, Node.js/Express, React Native, and MySQL/MongoDB, with hands-on experience deploying to AWS.",
  specialText: 'Open to full-time job and collaborative opportunities',
  cta: {
    title: 'see my resume',
    url: `/${resumeFileName}`,
    hideInDesktop: true,
  },
};

