import { z } from 'zod';
import { site } from '../data/site';

const name = (label: string) =>
  z
    .string()
    .trim()
    .min(2, `Please enter ${label} (at least 2 characters).`)
    .max(60, 'Please keep this under 60 characters.');

const choice = (label: string) => z.string().min(1, `Please choose ${label}.`);

const phone = z
  .string()
  .trim()
  .min(1, 'Please enter a WhatsApp or phone number.')
  .refine(
    (v) => /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15,
    'Enter a valid number, 7–15 digits (e.g. +880 1XXX XXXXXX).',
  );

const message = z.string().trim().max(500, 'Please keep your message under 500 characters.');

export const trialSchema = z.object({
  parentName: name('the parent’s name'),
  studentName: name('the student’s name'),
  grade: choice('a grade'),
  track: choice('a track'),
  slot: choice('a preferred time slot'),
  phone,
  message,
});

export const enrolSchema = trialSchema.extend({ subject: choice('a course') });

export const courseSchema = z.object({
  fullName: name('your name'),
  phone,
  occupation: choice('your current situation'),
  course: choice('a course'),
  time: choice('a preferred time'),
  message,
});

export function buildTrialMessage(d: z.infer<typeof trialSchema>): string {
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

export function buildEnrolMessage(d: z.infer<typeof enrolSchema>): string {
  return [
    `Assalamu Alaikum, I would like to enroll my child at ${site.name}.`,
    '',
    `Course: ${d.subject}`,
    `Parent Name: ${d.parentName}`,
    `Student Name: ${d.studentName}`,
    `Grade: ${d.grade}`,
    `Track: ${d.track}`,
    `Preferred Slot: ${d.slot}`,
    `Phone Number: ${d.phone}`,
    `Message: ${d.message || '-'}`,
    '',
    'Please share the course fee and schedule.',
  ].join('\n');
}

export function buildCourseMessage(d: z.infer<typeof courseSchema>): string {
  return [
    `Assalamu Alaikum, I would like to enroll in a professional course at ${site.name}.`,
    '',
    `Name: ${d.fullName}`,
    `Current Situation: ${d.occupation}`,
    `Course: ${d.course}`,
    `Preferred Time: ${d.time}`,
    `Phone Number: ${d.phone}`,
    `Message: ${d.message || '-'}`,
    '',
    'Please share the course fee and schedule.',
  ].join('\n');
}
