import { useState } from 'react';
import type { Accent, Subject } from '../../data/curriculum';
import { courseHref } from '../../lib/catalog';
import { ButtonLink } from '../ui/Button';
import { cn } from '../../lib/cn';

const accents: Record<Accent, { bar: string; icon: string; active: string }> = {
  emerald: { bar: 'from-emerald-500 to-teal-400', icon: 'bg-emerald-100 text-emerald-700', active: 'bg-emerald-700' },
  indigo: { bar: 'from-royal to-indigo-400', icon: 'bg-indigo-100 text-indigo-700', active: 'bg-indigo-700' },
  amber: { bar: 'from-amber-500 to-yellow-300', icon: 'bg-amber-100 text-amber-800', active: 'bg-amber-800' },
  rose: { bar: 'from-rose-500 to-orange-300', icon: 'bg-rose-100 text-rose-700', active: 'bg-rose-700' },
  sky: { bar: 'from-sky-500 to-cyan-300', icon: 'bg-sky-100 text-sky-700', active: 'bg-sky-700' },
};

export function SubjectCard({ subject, playful }: { subject: Subject; playful: boolean }) {
  const [selected, setSelected] = useState(0);
  const a = accents[subject.accent];
  const Icon = subject.icon;
  return (
    <article className={cn('flex h-full flex-col overflow-hidden border border-line bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift', playful ? 'rounded-[2rem]' : 'rounded-2xl')}>
      <div aria-hidden className={cn('h-1.5 bg-gradient-to-r', a.bar)} />
      <div className="flex flex-1 flex-col p-6">
        <span className={cn('grid size-12 place-items-center', a.icon, playful ? 'rounded-full' : 'rounded-xl')}><Icon aria-hidden className="size-6" /></span>
        <h3 className="mt-5 text-lg font-bold">{subject.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{subject.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={`${subject.title} topics`}>
          {subject.topics.map((topic, i) => (
            <button
              key={topic.name}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className={cn('min-h-9 rounded-full px-3 text-xs font-semibold transition-colors', i === selected ? cn(a.active, 'text-white') : 'bg-slate-100 text-slate-700 hover:bg-slate-200')}
            >
              {topic.name}
            </button>
          ))}
        </div>
        <div className="mt-auto pt-5">
          <p aria-live="polite" className="min-h-20 rounded-xl bg-ivory p-3 text-sm leading-relaxed text-slate-700">{subject.topics[selected].detail}</p>
          <ButtonLink size="sm" className="mt-4 w-full" href={courseHref(subject.title)}>
            Enroll<span className="sr-only"> in {subject.title}</span>
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
