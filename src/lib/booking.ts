import { z } from 'zod';
import { site } from '../data/site';

const name = (label: string) =>
  z
    .string()
    .trim()
    .min(2, `Please enter the ${label} (at least 2 characters).`)
    .max(60, 'Please keep this under 60 characters.');

export const bookingSchema = z.object({
  parentName: name('parent’s name'),
  studentName: name('student’s name'),
  grade: z.string().min(1, 'Please choose a grade.'),
  track: z.string().min(1, 'Please choose a track.'),
  slot: z.string().min(1, 'Please choose a preferred time slot.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Please enter a WhatsApp or phone number.')
    .refine(
      (v) => /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15,
      'Enter a valid number, 7–15 digits (e.g. +880 1XXX XXXXXX).',
    ),
  message: z.string().trim().max(500, 'Please keep your message under 500 characters.'),
});

export type BookingData = z.infer<typeof bookingSchema>;

export function buildBookingMessage(d: BookingData): string {
  return [
    `Assalamu Alaikum, I would like to book a free trial class at ${site.name}.`,
    '',
    `Parent Name: ${d.parentName}`,
    `Student Name: ${d.studentName}`,
    `Grade: ${d.grade}`,
    `Track: ${d.track}`,
    `Preferred Slot: ${d.slot}`,
    `Phone Number: ${d.phone}`,
    `Message: ${d.message || '-'}`,
    '',
    'Please let me know the available trial class schedule.',
  ].join('\n');
}
