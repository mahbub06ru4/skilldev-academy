import { ArrowLeft, Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { slots } from '../../data/schedule';
import { site } from '../../data/site';
import { useBooking } from '../../hooks/useBooking';
import type { CatalogItem } from '../../lib/catalog';
import { trackOptions } from '../../lib/trackOptions';
import { tracks } from '../../data/curriculum';
import { Button, ButtonLink } from '../ui/Button';

const TBA = 'To be announced';

export default function CoursePage({ item }: { item: CatalogItem | undefined }) {
  const book = useBooking();
  const heading = useRef<HTMLHeadingElement>(null);
  const title = !item ? 'Course not found' : item.type === 'adult' ? item.course.title : item.subject.title;

  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | ${site.name}`;
    heading.current?.focus({ preventScroll: true });
    return () => { document.title = previous; };
  }, [title]);

  if (!item) {
    return (
      <div className="shell py-24 text-center">
        <h1 ref={heading} tabIndex={-1} className="text-3xl font-extrabold">{title}</h1>
        <ButtonLink className="mt-8" href="#programs">Browse courses</ButtonLink>
      </div>
    );
  }

  const adult = item.type === 'adult';
  const Icon = adult ? item.course.icon : item.subject.icon;
  const price = (adult ? item.course.price : item.subject.price) ?? TBA;
  // Slots that suit the track; the individual clinics slot is open to everyone.
  const childTimes = !adult
    ? slots.filter((s) => (item.track.id === 'foundation' ? s.id !== 'slot-3' : s.id === 'slot-3' || s.id === 'slot-4')).map((s) => s.time)
    : [];

  const facts: [string, string][] = adult
    ? [['For', item.course.audience === 'freelancers' ? 'Freelancers' : 'Working professionals'], ['Duration', item.course.duration ?? TBA], ['Level', item.course.level ?? TBA], ['Class times', item.course.classTimes ?? site.adultHours]]
    : [['For', item.track.grades], ['Track', item.track.title], ['Proposed times', childTimes.join(', ')]];

  const enroll = () =>
    item.type === 'adult'
      ? book({ kind: 'course', course: title })
      : book({ kind: 'enrol', subject: title, track: trackOptions[tracks.indexOf(item.track)] });

  return (
    <div className="shell py-10 sm:py-14">
      <a href={adult ? '#professional' : '#programs'} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-royal hover:text-emerald-700">
        <ArrowLeft aria-hidden className="size-4" /> Back to courses
      </a>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <div>
          <span className="grid size-16 place-items-center rounded-2xl bg-blue-100 text-royal"><Icon aria-hidden className="size-8" /></span>
          <h1 ref={heading} tabIndex={-1} className="mt-6 text-3xl font-extrabold outline-none sm:text-4xl">{title}</h1>
          <p className="mt-4 text-lg text-slate-600">
            {adult ? 'A proposed course for adult learners, planned separately from our children’s classes.' : item.subject.summary}
          </p>
          <h2 className="mt-10 text-xl font-bold">What you’ll learn</h2>
          <ul className="mt-4 space-y-3">
            {(adult ? item.course.learn.map((name) => ({ name, detail: '' })) : item.subject.topics).map(({ name, detail }) => (
              <li key={name} className="flex gap-3 rounded-2xl border border-line bg-white p-4">
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-emerald-700" />
                <span><span className="font-semibold text-navy">{name}</span>{detail && <span className="mt-1 block text-sm text-slate-600">{detail}</span>}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside aria-label="Pricing and enrollment" className="rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8 lg:sticky lg:top-24">
          <h2 className="text-sm font-bold tracking-widest text-emerald-700 uppercase">Course fee</h2>
          <p className="mt-2 font-display text-3xl font-extrabold text-navy">{price}</p>
          <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
            {facts.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-500">{term}</dt>
                <dd className="text-right font-semibold text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          <Button size="lg" className="mt-6 w-full" onClick={enroll}>Enroll now</Button>
          <p className="mt-3 text-center text-xs text-slate-500">
            This sends an enrollment request on WhatsApp. No payment is taken here, and your place is confirmed only when our team replies.
          </p>
        </aside>
      </div>
    </div>
  );
}
