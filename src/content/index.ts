import type { Copy, Language } from './types';
import { en } from './en';
import { kk } from './kk';
import { ru } from './ru';

export type { Copy, Language };
export const copy: Record<Language, Copy> = { kk, ru, en };
export const languages: Array<{ id: Language; label: string }> = [
  { id: 'kk', label: 'KK' },
  { id: 'ru', label: 'RU' },
  { id: 'en', label: 'EN' },
];
