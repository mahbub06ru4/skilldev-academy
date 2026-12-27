import { ArrowRight, CalendarClock, Languages, Rocket, School } from 'lucide-react';
import * as m from 'motion/react-m';
import { site } from '../../data/site';
import { useBooking } from '../../hooks/useBooking';
import { Button, ButtonLink } from '../ui/Button';
import { HeroVisual } from './HeroVisual';

const trust = [
  { icon: School, title: 'School & Work Friendly', text: 'Designed to fit around daytime classes and jobs.' },
  { icon: CalendarClock, title: 'Flexible Schedule', text: 'Live and recorded learning.' },
  { icon: Languages, title: 'Faith & Languages', text: 'Quran, Arabic, English, Bangla, and introductory global languages.' },
  { icon: Rocket, title: 'Future Tech Labs', text: 'Coding, AI, robotics and drones for children; workplace AI and data skills for adults.' },
];

export function HeroSection() {
  const book = useBooking();
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="pattern-star absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="shell relative grid grid-cols-1 items-center gap-12 pt-10 pb-16 lg:grid-cols-[1.05fr_1fr] lg:pt-16 lg:pb-20">
        <m.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="inline-block rounded-full border border-emerald-600/25 bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-800 sm:text-sm">
            KG to Class 8 • Job Seekers &amp; Professionals • Online Live &amp; Recorded
          </p>
          <p className="mt-6 text-xs font-bold tracking-[0.18em] text-royal uppercase">{site.tagline}</p>
          <h1 id="hero-title" className="mt-3 text-4xl leading-[1.12] font-extrabold sm:text-5xl xl:text-[3.5rem]">
            Everything Regular School &amp; Work Don’t Teach—
            <span className="block bg-gradient-to-r from-royal to-emerald-700 bg-clip-text text-transparent">Built Around Your Schedule.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            SkillDev Academy is a growth partner for children and adults. KG to Class 8 learners build Quranic fluency, language confidence, academic understanding and technology skills through 3:00 PM – 9:00 PM live mentor sessions and recorded labs. Job seekers and professionals can build career skills through {site.adultHours} courses designed not to disturb their regular work.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={() => book()}>Book a Free Trial Class <ArrowRight aria-hidden className="size-5" /></Button>
            <ButtonLink size="lg" variant="secondary" href="#programs">Explore KG–8 Curriculum</ButtonLink>
          </div>
          <p className="mt-5 text-sm text-slate-600">
            Job seeker or working professional?{' '}
            <a href="#professional" className="font-semibold text-royal underline underline-offset-4 hover:text-emerald-700">See our adult courses</a>
          </p>
        </m.div>
        <HeroVisual />
      </div>
      <div className="shell relative pb-4">
        <ul className="grid overflow-hidden rounded-3xl border border-line bg-line shadow-soft [gap:1px] sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 bg-white p-5 sm:p-6">
              <Icon aria-hidden className="size-7 shrink-0 text-emerald-700" />
              <div>
                <h2 className="text-base font-bold">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
