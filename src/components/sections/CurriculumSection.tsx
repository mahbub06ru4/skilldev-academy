import { ArrowRight } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { journey, tracks, type TrackId } from '../../data/curriculum';
import { useBooking } from '../../hooks/useBooking';
import { cn } from '../../lib/cn';
import { trackOptions } from '../../lib/trackOptions';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { Tabs } from '../ui/Tabs';
import { SubjectCard } from './SubjectCard';

interface Props {
  active: TrackId;
  onChange: (id: TrackId) => void;
}

export function CurriculumSection({ active, onChange }: Props) {
  const book = useBooking();
  const index = tracks.findIndex((t) => t.id === active);
  const track = tracks[index];

  return (
    <section id="programs" aria-labelledby="programs-title" tabIndex={-1} className="border-y border-line bg-white py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          id="programs-title"
          eyebrow="Curriculum Explorer"
          title="Two Specialized Learning Tracks — KG to Class 8"
          description="Follow the journey, choose a track, then tap any topic to see what it means."
        />

        <Reveal className="mt-12">
          <ol aria-label="Learning journey" className="relative grid gap-4 md:grid-cols-4">
            <span aria-hidden className="absolute top-6 right-[12%] left-[12%] hidden h-0.5 bg-gradient-to-r from-emerald-500 via-royal to-amber-500 md:block" />
            {journey.map((step, i) => (
              <li key={step.stage} className="relative">
                <button
                  type="button"
                  onClick={() => onChange(step.track)}
                  className="group flex w-full items-start gap-4 rounded-2xl p-2 text-left md:flex-col md:items-center md:text-center"
                >
                  <span className={cn('grid size-9 shrink-0 place-items-center rounded-full border-4 border-white font-display text-sm font-extrabold shadow-soft transition group-hover:scale-110 md:size-12', step.track === active ? 'bg-royal text-white' : 'bg-slate-100 text-navy')}>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-display font-bold text-navy">{step.stage}</span>
                    <span className="block text-xs font-semibold text-emerald-700">{step.grades}</span>
                    <span className="mt-1 block text-sm text-slate-600">{step.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-12">
          <Tabs
            label="Learning tracks"
            active={active}
            onChange={onChange}
            tabs={tracks.map((t) => ({ id: t.id, label: t.title, hint: t.grades }))}
          />
        </div>

        <div role="tabpanel" id={`panel-${track.id}`} aria-labelledby={`tab-${track.id}`} tabIndex={0} className="mt-10 rounded-3xl">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={track.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
              <p className="mx-auto max-w-2xl text-center text-lg font-medium text-navy">{track.subtitle}</p>
              <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {track.subjects.map((subject) => (
                  <SubjectCard key={subject.title} subject={subject} playful={track.id === 'foundation'} />
                ))}
                <div className="pattern-star flex flex-col items-start justify-center rounded-3xl bg-navy p-8 text-white">
                  <h3 className="text-2xl font-extrabold text-white">Not sure where your child fits?</h3>
                  <p className="mt-3 text-slate-300">Try a free class and talk it through with us.</p>
                  <Button variant="amber" className="mt-6" onClick={() => book({ track: trackOptions[index] })}>
                    Book a trial for {track.grades} <ArrowRight aria-hidden className="size-4" />
                  </Button>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
