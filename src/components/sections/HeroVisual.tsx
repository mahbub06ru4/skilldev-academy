import * as m from 'motion/react-m';
import { useState } from 'react';
import { cn } from '../../lib/cn';
import { slots } from '../../data/schedule';
import { site } from '../../data/site';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const cards = [
  {
    title: 'Quran & Tajweed',
    focus: ['Noorani Qaida', 'Tajweed practice', 'Daily Duas'],
    progress: [70, 55, 80],
    tone: 'bg-emerald-100 text-emerald-700',
    art: (
      <>
        <path d="M24 16c-4-3-10-4-16-3v22c6-1 12 0 16 3 4-3 10-4 16-3V13c-6-1-12 0-16 3zM24 16v22" {...stroke} />
        <path d="M24 3l2 4 4 1-4 2-2 4-2-4-4-2 4-1z" fill="#f59e0b" />
      </>
    ),
  },
  {
    title: 'Language Fluency',
    focus: ['Spoken Arabic', 'English speaking', 'Bangla stories'],
    progress: [60, 75, 65],
    tone: 'bg-sky-100 text-sky-700',
    art: (
      <>
        <path d="M6 9h24v17H18l-8 7v-7H6z" {...stroke} />
        <path d="M30 18h12v17h-4v6l-7-6H20v-5" {...stroke} />
        <text x="18" y="22.5" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">ع A</text>
      </>
    ),
  },
  {
    title: 'Coding & Advanced AI',
    focus: ['Python basics', 'AI fundamentals', 'Ethical AI use'],
    progress: [50, 40, 68],
    tone: 'bg-indigo-100 text-indigo-700',
    art: (
      <>
        <rect x="12" y="12" width="24" height="24" rx="6" {...stroke} />
        <path d="M18 12V5M30 12V5M18 43v-7M30 43v-7M12 18H5M12 30H5M43 18h-7M43 30h-7M21 20l-4 4 4 4M27 20l4 4-4 4" {...stroke} />
      </>
    ),
  },
  {
    title: 'Robotics & Drone Technology',
    focus: ['Circuit simulation', 'Sensor logic', 'Flight principles'],
    progress: [45, 58, 35],
    tone: 'bg-amber-100 text-amber-700',
    art: (
      <>
        <path d="M14 14l20 20M34 14L14 34" {...stroke} />
        {[[11, 11], [37, 11], [11, 37], [37, 37]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" {...stroke} />)}
        <rect x="17" y="17" width="14" height="14" rx="4" fill="currentColor" />
      </>
    ),
  },
];

const times = [...slots, { id: 'adults', time: site.adultHours, audience: 'Freelancers & professionals' }];

/** Illustrative dashboard: sample values only, labelled as a preview. */
export function HeroVisual() {
  const [active, setActive] = useState(0);
  const [slot, setSlot] = useState(0);
  const current = cards[active];
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-emerald-200/60 via-blue-200/50 to-amber-200/50 blur-2xl" />
      <div className="rounded-[2rem] border border-white bg-white/80 p-4 shadow-lift backdrop-blur-xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-sm font-bold text-navy">
            <span className="relative flex size-2.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative size-2.5 rounded-full bg-emerald-600" />
            </span>
            Live session view
          </p>
          <p className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Illustrative preview</p>
        </div>

        <div className="mt-4 rounded-2xl bg-navy p-4 text-white">
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 48 48" aria-hidden className="size-14 shrink-0 rounded-2xl bg-white p-2 text-royal">{current.art}</svg>
            <div className="min-w-0" aria-live="polite">
              <p className="text-xs text-slate-300">Sample learning progress</p>
              <p className="font-display text-base font-bold">{current.title}</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2.5">
            {current.focus.map((name, i) => (
              <li key={name} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 text-xs text-slate-200">
                {name}
                <span className="h-2 overflow-hidden rounded-full bg-white/10">
                  <m.span
                    className="block h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${current.progress[i]}%` }}
                    transition={{ duration: 0.7, delay: i * 0.08 }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3" role="group" aria-label="Preview a learning area">
          {cards.map((card, i) => (
            <button
              key={card.title}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn('flex items-center gap-3 rounded-2xl border bg-white p-3 text-left transition hover:-translate-y-0.5 hover:shadow-soft', i === active ? 'border-emerald-600 ring-2 ring-emerald-600/20' : 'border-line')}
            >
              <svg viewBox="0 0 48 48" aria-hidden className={cn('size-11 shrink-0 rounded-xl p-1.5', card.tone)}>{card.art}</svg>
              <span className="text-xs leading-snug font-bold text-navy sm:text-sm">{card.title}</span>
            </button>
          ))}
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-600">Proposed time slots</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {times.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={i === slot}
                onClick={() => setSlot(i)}
                className={cn('min-h-9 rounded-full px-3 text-xs font-semibold transition-colors', i === slot ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200')}
              >
                {s.id === 'adults' ? `${s.time} · Adults` : s.time.split(' – ')[0]}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-600" aria-live="polite">{times[slot].time} · {times[slot].audience}</p>
        </div>
      </div>
    </div>
  );
}
