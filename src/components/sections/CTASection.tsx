import { CalendarCheck } from 'lucide-react';
import { useBooking } from '../../hooks/useBooking';
import { Button } from '../ui/Button';
import { LogoMark } from '../ui/Logo';
import { Reveal } from '../ui/Reveal';
import { WhatsAppButton } from '../ui/WhatsAppButton';

export function CTASection() {
  const book = useBooking();
  return (
    <section id="trial" aria-labelledby="trial-title" className="bg-white px-0 pb-20 sm:pb-28">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-royal via-navy to-emerald-900 px-6 py-14 text-center shadow-lift sm:px-12 sm:py-20">
            <div aria-hidden className="pattern-star absolute inset-0" />
            <LogoMark className="float-slow absolute -right-8 -bottom-8 size-44 opacity-20" />
            <LogoMark className="drift absolute -top-6 -left-6 size-28 opacity-15" />
            <div className="relative mx-auto max-w-2xl">
              <h2 id="trial-title" className="text-3xl font-extrabold text-white sm:text-4xl">Experience SkillDev Academy With a Free Trial Class</h2>
              <p className="mt-4 text-lg text-blue-100">Discover how balanced, interactive learning can complement your child’s regular school journey.</p>
              <p className="mt-3 text-sm text-blue-100">
                Job seeker or professional?{' '}
                <button type="button" onClick={() => book({ kind: 'course' })} className="font-semibold text-amber-300 underline underline-offset-4">Enquire about adult courses</button>
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button variant="amber" size="lg" onClick={() => book()}><CalendarCheck aria-hidden className="size-5" /> Book Free Trial</Button>
                <WhatsAppButton variant="ghostLight" size="lg" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
