import { CheckCircle2, Clock } from 'lucide-react';
import { blendedFeatures, slots, WINDOW_MINUTES } from '../../data/schedule';
import { site } from '../../data/site';
import { useBooking } from '../../hooks/useBooking';
import { slotLabel } from '../../lib/trackOptions';
import { Button, ButtonLink } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function ScheduleSection() {
  const book = useBooking();
  return (
    <section id="schedule" aria-labelledby="schedule-title" tabIndex={-1} className="relative bg-navy py-20 sm:py-28">
      <div aria-hidden className="pattern-star absolute inset-0 opacity-60" />
      <div className="shell relative">
        <SectionHeading
          dark
          id="schedule-title"
          eyebrow="Flexible Schedule"
          title="Pick a Slot That Fits Your Routine"
          description="Live sessions for KG to Class 8 are planned within the 3:00 PM – 9:00 PM window, supported by recorded learning modules."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {slots.map((slot, i) => (
            <Reveal key={slot.id} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/10">
                <p className="flex items-center justify-between text-xs font-bold tracking-widest text-emerald-300 uppercase">
                  {slot.name} <span className="rounded-full bg-amber-400/15 px-2.5 py-1 tracking-normal text-amber-300 normal-case">Proposed</span>
                </p>
                <h3 className="mt-4 text-xl font-extrabold text-white">{slot.time}</h3>
                <p className="mt-2 text-sm text-slate-300">{slot.audience}</p>
                <div aria-hidden className="mt-auto pt-6">
                  <div className="relative h-2 rounded-full bg-white/10">
                    <span
                      className="absolute h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-400"
                      style={{ left: `${(slot.start / WINDOW_MINUTES) * 100}%`, width: `${(slot.length / WINDOW_MINUTES) * 100}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between text-[0.65rem] text-slate-400"><span>3 PM</span><span>9 PM</span></div>
                </div>
                <Button variant="ghostLight" size="sm" className="mt-5 w-full" onClick={() => book({ slot: slotLabel(slot) })}>
                  Prefer this slot<span className="sr-only">: {slot.time}</span>
                </Button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-amber-400/40 bg-amber-400/10 p-6 text-center sm:flex-row sm:justify-between sm:p-8 sm:text-left">
            <div>
              <p className="text-xs font-bold tracking-widest text-amber-300 uppercase">Job seekers &amp; professionals</p>
              <h3 className="mt-2 text-2xl font-extrabold text-white">{site.adultHours}</h3>
              <p className="mt-1 text-sm text-slate-300">Evening classes planned for adults, after the working day.</p>
            </div>
            <ButtonLink variant="amber" href="#professional">See adult courses</ButtonLink>
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <div className="rounded-3xl bg-white p-6 sm:p-8">
            <h3 className="flex items-center gap-3 text-xl font-extrabold"><Clock aria-hidden className="size-6 text-emerald-700" /> Blended learning</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {blendedFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm font-semibold text-navy"><CheckCircle2 aria-hidden className="size-5 shrink-0 text-emerald-600" />{f}</li>
              ))}
            </ul>
          </div>
        </Reveal>
        <p className="mt-5 text-center text-sm text-slate-300">
          Slots are proposed and not guaranteed until confirmed. {site.timeZone ? `Times are in ${site.timeZone}.` : 'Please confirm the time zone with us when you enquire.'}
        </p>
      </div>
    </section>
  );
}
