import { tracks } from '../data/curriculum';
import { slots } from '../data/schedule';

export const grades = ['KG', ...Array.from({ length: 8 }, (_, i) => `Class ${i + 1}`)];
export const trackOptions = [...tracks.map((t) => `${t.title} (${t.grades})`), 'Not sure yet'];
export const slotLabel = (s: (typeof slots)[number]) => `${s.time} (${s.name})`;
export const slotOptions = [...slots.map(slotLabel), 'Flexible / not sure yet'];
