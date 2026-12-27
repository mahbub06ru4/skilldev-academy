/**
 * Owner-editable settings. Values come from environment variables (see .env.example);
 * you can also replace the empty-string fallbacks here. Empty values are shown as
 * "to be announced" rather than as broken links.
 */
const env = import.meta.env;

export const site = {
  name: 'SkillDev Academy',
  tagline: 'AI-Powered Early Years, School & Future Skills Institute',
  hours: '3:00 PM – 9:00 PM',
  /** Freelancer and professional courses. */
  adultHours: '9:00 PM – 11:00 PM',
  /** e.g. "Bangladesh Standard Time (GMT+6)". Left empty until confirmed. */
  timeZone: '',
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  email: env.VITE_CONTACT_EMAIL || 'info@skilldev.org',
  socials: [
    { label: 'Facebook', url: env.VITE_FACEBOOK_URL || '' },
    { label: 'YouTube', url: env.VITE_YOUTUBE_URL || '' },
    { label: 'Instagram', url: env.VITE_INSTAGRAM_URL || '' },
    { label: 'LinkedIn', url: env.VITE_LINKEDIN_URL || '' },
  ],
};

export const navLinks = [
  { id: 'programs', label: 'Programs' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'professional', label: 'For Professionals' },
  { id: 'mission', label: 'Mission & Vision' },
  { id: 'team', label: 'Our Team' },
  { id: 'faq', label: 'FAQ' },
];
