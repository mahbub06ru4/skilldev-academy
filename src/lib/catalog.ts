import { courses, type Course } from '../data/courses';
import { tracks, type Subject, type Track } from '../data/curriculum';

/** Every children's subject and adult course has its own page at #/course/{slug}. */
export const slugify = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const courseHref = (title: string) => `#/course/${slugify(title)}`;

export type CatalogItem =
  | { type: 'subject'; subject: Subject; track: Track }
  | { type: 'adult'; course: Course };

export function findItem(slug: string): CatalogItem | undefined {
  for (const track of tracks) {
    const subject = track.subjects.find((s) => slugify(s.title) === slug);
    if (subject) return { type: 'subject', subject, track };
  }
  const course = courses.find((c) => slugify(c.title) === slug);
  return course && { type: 'adult', course };
}
