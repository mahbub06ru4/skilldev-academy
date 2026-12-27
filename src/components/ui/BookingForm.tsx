import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Copy, LoaderCircle, Send } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import type { BookingPreset } from '../../hooks/useBooking';
import { bookingSchema, buildBookingMessage, type BookingData } from '../../lib/booking';
import { grades, slotOptions, trackOptions } from '../../lib/trackOptions';
import { isWhatsAppConfigured, whatsappUrl } from '../../lib/whatsapp';
import { Button, ButtonLink } from './Button';

type Result = { status: 'ready'; url: string; opened: boolean } | { status: 'failed'; message: string };

const inputClass =
  'w-full min-h-12 rounded-xl border border-slate-300 bg-white px-3.5 text-base text-navy placeholder:text-slate-400 aria-invalid:border-red-600';

export default function BookingForm({ preset, onClose }: { preset: BookingPreset; onClose: () => void }) {
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      parentName: '', studentName: '', grade: '', phone: '', message: '',
      track: preset.track ?? '', slot: preset.slot ?? '',
    },
  });

  const onSubmit = async (data: BookingData) => {
    const message = buildBookingMessage(data);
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
          Your inquiry reaches us only after you send it. Nothing has been saved or booked yet, and a trial is confirmed only when our team replies.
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

  const field = (id: keyof BookingData) => ({
    id,
    'aria-invalid': Boolean(errors[id]),
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
    ...register(id),
  });

  const wrap = (id: keyof BookingData, label: string, control: ReactNode, full = false) => (
    <div className={full ? 'sm:col-span-2' : undefined}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
      {control}
      {errors[id] && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          {errors[id]?.message}
        </p>
      )}
    </div>
  );

  const select = (id: keyof BookingData, label: string, placeholder: string, options: string[], full = false) =>
    wrap(
      id,
      label,
      <select {...field(id)} className={inputClass}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>,
      full,
    );

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
      {wrap('parentName', 'Parent Name', <input {...field('parentName')} autoComplete="name" className={inputClass} />)}
      {wrap('studentName', 'Student Name', <input {...field('studentName')} autoComplete="off" className={inputClass} />)}
      {select('grade', 'Grade', 'Select grade', grades)}
      {wrap('phone', 'WhatsApp / Phone Number', <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+880 1XXX XXXXXX" className={inputClass} />)}
      {select('track', 'Track of Interest', 'Select track', trackOptions, true)}
      {select('slot', 'Preferred Time Slot', 'Select slot', slotOptions, true)}
      {wrap('message', 'Message (optional)', <textarea {...field('message')} rows={3} className={`${inputClass} py-3`} />, true)}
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
