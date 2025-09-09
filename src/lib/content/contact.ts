import { author } from '@/lib/content/portfolio';
import { ContactSectionType } from '@/lib/types/sections';

export const contactSection: ContactSectionType = {
  title: 'get in touch',
  subtitle: "what's next",
  paragraphs: [
    'I’m currently looking for new opportunities in full‑stack web or mobile development.',
    'Whether you have a project to discuss or just want to say hi, my inbox is open!',
  ],
  link: `mailto:${author.email}`,
};
