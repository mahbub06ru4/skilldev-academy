import { Compass, HeartHandshake, Hammer, Infinity as InfinityIcon, Telescope, Target } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const goals = [
  { icon: HeartHandshake, label: 'Nurture Character & Faith' },
  { icon: Hammer, label: 'Turn Screen Time Into Creation' },
  { icon: InfinityIcon, label: 'Learn Without Limits' },
];

const arch = 'flex h-full flex-col items-center rounded-t-[10rem] rounded-b-3xl border p-8 pt-12 text-center shadow-soft';

export function MissionVisionSection() {
  return (
    <section id="mission" aria-labelledby="mission-title" tabIndex={-1} className="py-20 sm:py-28">
      <div className="shell">
        <SectionHeading id="mission-title" eyebrow="Mission, Vision & Goals" title="Shaping Confident, Future-Ready Learners—One Session at a Time" />
        <div className="mx-auto mt-14 grid max-w-md gap-6 lg:max-w-none lg:grid-cols-3 lg:items-end">
          <Reveal className="h-full">
            <article className={`${arch} border-line bg-white`}>
              <span className="grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Compass aria-hidden className="size-8" /></span>
              <h3 className="mt-6 text-2xl font-extrabold">Mission</h3>
              <p className="mt-4 leading-relaxed text-slate-600">Empower children and adults with moral values, global communication skills, and practical technology knowledge while supporting their regular school or work.</p>
            </article>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <article className={`${arch} border-royal bg-gradient-to-b from-royal to-navy lg:pb-16`}>
              <span className="grid size-16 place-items-center rounded-full bg-white/10 text-amber-300"><Telescope aria-hidden className="size-8" /></span>
              <h3 className="mt-6 text-2xl font-extrabold text-white">Vision</h3>
              <p className="mt-4 leading-relaxed text-blue-100">Build a globally connected learning community that starts online and may expand into physical innovation and language learning facilities.</p>
            </article>
          </Reveal>
          <Reveal delay={0.2} className="h-full">
            <article className={`${arch} border-line bg-white`}>
              <span className="grid size-16 place-items-center rounded-full bg-amber-100 text-amber-800"><Target aria-hidden className="size-8" /></span>
              <h3 className="mt-6 text-2xl font-extrabold">Core Goals</h3>
              <ol className="mt-5 w-full space-y-3 text-left">
                {goals.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3 rounded-2xl bg-ivory p-3 text-sm font-bold text-navy">
                    <Icon aria-hidden className="size-5 shrink-0 text-emerald-700" />{label}
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
