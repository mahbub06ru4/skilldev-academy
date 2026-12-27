import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Copy, LoaderCircle, Send } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { courses } from '../../data/courses';
import { tracks } from '../../data/curriculum';
import { site } from '../../data/site';
import type { BookingPreset } from '../../hooks/useBooking';
import { buildCourseMessage, buildEnrolMessage, buildTrialMessage, courseSchema, enrolSchema, trialSchema } from '../../lib/booking';
import { grades, slotOptions, trackOptions } from '../../lib/trackOptions';
import { isWhatsAppConfigured, whatsappUrl } from '../../lib/whatsapp';
import { Button, ButtonLink } from './Button';

type Result = { status: 'ready'; url: string; opened: boolean } | { status: 'failed'; message: string };
type Values = Record<string, string>;

interface Field {
  id: string;
  label: string;
  type?: 'tel' | 'select' | 'textarea';
  placeholder?: string;
  options?: string[];
  autoComplete?: string;
  full?: boolean;
}

const phoneField: Field = { id: 'phone', label: 'WhatsApp / Phone Number', type: 'tel', autoComplete: 'tel', placeholder: '+880 1XXX XXXXXX' };
const messageField: Field = { id: 'message', label: 'Message (optional)', type: 'textarea', full: true };

const trialFields: Field[] = [
  { id: 'parentName', label: 'Parent Name', autoComplete: 'name' },
  { id: 'studentName', label: 'Student Name', autoComplete: 'off' },
  { id: 'grade', label: 'Grade', type: 'select', placeholder: 'Select grade', options: grades },
  phoneField,
  { id: 'track', label: 'Track of Interest', type: 'select', placeholder: 'Select track', options: trackOptions, full: true },
  { id: 'slot', label: 'Preferred Time Slot', type: 'select', placeholder: 'Select slot', options: slotOptions, full: true },
  messageField,
];

const forms = {
  trial: {
    schema: trialSchema,
    build: buildTrialMessage as (d: never) => string,
    fields: trialFields,
  },
  enrol: {
    schema: enrolSchema,
    build: buildEnrolMessage as (d: never) => string,
    fields: [
      { id: 'subject', label: 'Course', type: 'select', placeholder: 'Select course', options: tracks.flatMap((t) => t.subjects.map((s) => s.title)), full: true },
      ...trialFields,
    ] as Field[],
  },
  course: {
    schema: courseSchema,
    build: buildCourseMessage as (d: never) => string,
    fields: [
      { id: 'fullName', label: 'Your Name', autoComplete: 'name' },
      phoneField,
      { id: 'occupation', label: 'Current Situation', type: 'select', placeholder: 'Select one', options: ['Freelancer', 'Working professional', 'University / college student', 'Other'] },
      { id: 'time', label: 'Preferred Time', type: 'select', placeholder: 'Select time', options: [site.adultHours, 'Another time (explained in my message)'] },
      { id: 'course', label: 'Course', type: 'select', placeholder: 'Select course', options: courses.map((c) => c.title), full: true },
      messageField,
    ] as Field[],
  },
};

const inputClass =
  'w-full min-h-12 rounded-xl border border-slate-300 bg-white px-3.5 text-base text-navy placeholder:text-slate-400 aria-invalid:border-red-600';

export default function BookingForm({ preset, onClose }: { preset: BookingPreset; onClose: () => void }) {
  const config = forms[preset.kind ?? 'trial'];
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);
  const presets: Record<string, string | undefined> = { track: preset.track, slot: preset.slot, course: preset.course, subject: preset.subject };
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(config.schema as unknown as z.ZodType<Values, Values>),
    defaultValues: Object.fromEntries(config.fields.map((f) => [f.id, presets[f.id] ?? ''])),
  });

  const onSubmit = async (data: Values) => {
    const message = config.build(data as never);
    if (!isWhatsAppConfigured) {
      setResult({ status: 'failed', message });
      return;
    }
    const url = whatsappUrl(message);
    // Open before any delay so the browser still treats it as a user action.
    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    await new Promise((resolve) => setTimeout(resolve, 500));
    setResult({ status: 'ready', url, opened: Boolean(tab) });
  };

  if (result?.status === 'ready') {
    return (
      <div role="status" className="py-4 text-center">
        <CheckCircle2 aria-hidden className="mx-auto size-14 text-emerald-600" />
        <h3 className="mt-4 text-xl font-extrabold">One more step: press send in WhatsApp</h3>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          {result.opened ? 'We opened WhatsApp with your message filled in.' : 'Your message is ready. Use the button below to open WhatsApp.'}{' '}
          Your inquiry reaches us only after you send it. Nothing has been saved or booked yet, and your place is confirmed only when our team replies.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={result.url} target="_blank" rel="noopener noreferrer">
            <Send aria-hidden className="size-4" /> Open WhatsApp
          </ButtonLink>
          <Button variant="secondary" onClick={onClose}>Done</Button>
        </div>
      </div>
    );
  }

  if (result?.status === 'failed') {
    return (
      <div role="alert" className="text-center">
        <AlertCircle aria-hidden className="mx-auto size-14 text-amber-600" />
        <h3 className="mt-4 text-xl font-extrabold">We could not open WhatsApp</h3>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          Our WhatsApp number has not been published yet, so your inquiry has <strong>not</strong> been sent. You can copy the message and keep it for later.
        </p>
        <pre className="mt-4 max-h-52 overflow-auto rounded-xl bg-slate-100 p-4 text-left font-sans text-sm whitespace-pre-wrap">{result.message}</pre>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={() => navigator.clipboard.writeText(result.message).then(() => setCopied(true))}>
            <Copy aria-hidden className="size-4" /> {copied ? 'Copied' : 'Copy message'}
          </Button>
          <Button variant="secondary" onClick={() => setResult(null)}>Back to form</Button>
        </div>
      </div>
    );
  }

  const control = (f: Field) => {
    const error = errors[f.id]?.message;
    const props = {
      id: f.id,
      className: inputClass,
      'aria-invalid': Boolean(error),
      'aria-describedby': error ? `${f.id}-error` : undefined,
      ...register(f.id),
    };
    let input: ReactNode;
    if (f.type === 'select') {
      input = (
        <select {...props}>
          <option value="">{f.placeholder}</option>
          {f.options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      );
    } else if (f.type === 'textarea') {
      input = <textarea {...props} rows={3} className={`${inputClass} py-3`} />;
    } else {
      input = <input {...props} type={f.type ?? 'text'} autoComplete={f.autoComplete} placeholder={f.placeholder} />;
    }
    return (
      <div key={f.id} className={f.full ? 'sm:col-span-2' : undefined}>
        <label htmlFor={f.id} className="mb-1.5 block text-sm font-semibold text-navy">{f.label}</label>
        {input}
        {error && (
          <p id={`${f.id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
      {config.fields.map(control)}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
          {isSubmitting ? <LoaderCircle aria-hidden className="size-5 animate-spin" /> : <Send aria-hidden className="size-5" />}
          {isSubmitting ? 'Preparing your message…' : 'Continue on WhatsApp'}
        </Button>
        <p className="mt-3 text-center text-xs text-slate-500">
          This website does not store your details. They are placed into a WhatsApp message that you choose whether to send.
        </p>
      </div>
    </form>
  );
}
