export type Language = 'kk' | 'ru' | 'en';

export type Copy = {
  nav: Record<string, string>;
  hero: { eyebrow: string; title: string; accent: string; body: string; primary: string; secondary: string; note: string };
  labels: { currently: string; focus: string; location: string; available: string; status: string; selected: string };
  sections: Record<string, { kicker: string; title: string; body: string }>;
  education: { university: string; degree: string; details: string; school: string; schoolValue: string; note: string };
  projects: Array<{ number: string; title: string; description: string; tags: string[]; status: string }>;
  learning: Array<{ title: string; body: string; icon: string }>;
  interests: Array<{ title: string; body: string }>;
  future: { title: string; body: string; items: string[]; cta: string };
  contact: { body: string; privacy: string };
  footer: string;
  meta: { title: string; description: string };
  ui: Record<'av' | 'loc' | 'focus' | 'connect' | 'top' | 'skip' | 'open' | 'close' | 'nav' | 'lang' | 'summary' | 'alt' | 'role', string>;
  achievements: { title: string; items: Array<{ title: string; body: string }> };
};
