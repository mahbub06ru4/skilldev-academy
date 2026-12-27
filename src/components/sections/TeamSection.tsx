import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { founder, trainers, type Member } from '../../data/team';
import { cn } from '../../lib/cn';
import { Card } from '../ui/Card';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function Avatar({ member, className }: { member: Member; className: string }) {
  const shape = cn('shrink-0 rounded-full', className);
  if (member.photo) {
    return <img src={`${import.meta.env.BASE_URL}${member.photo}`} alt={member.name || member.role} loading="lazy" className={cn(shape, 'object-cover')} />;
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn(shape, 'bg-blue-100 text-royal')}>
      <circle cx="32" cy="25" r="11" fill="currentColor" opacity=".55" />
      <path d="M12 56c2-13 10-18 20-18s18 5 20 18z" fill="currentColor" opacity=".55" />
    </svg>
  );
}

function Profile({ member }: { member: Member }) {
  return (
    <>
      <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase">{member.role}</p>
      <h3 className={cn('mt-2 text-lg font-bold', !member.name && 'text-slate-500')}>{member.name || 'Name to be announced'}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{member.bio}</p>
      {member.qualifications && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {member.qualifications.map((q) => <li key={q} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{q}</li>)}
        </ul>
      )}
    </>
  );
}

function FounderCard() {
  const [open, setOpen] = useState(false);
  return (
    <article className="rounded-3xl border border-line bg-ivory p-8 shadow-soft">
      <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <Avatar member={founder} className="size-32" />
        <div>
          <Profile member={founder} />
          {founder.details && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls="founder-details"
              onClick={() => setOpen((v) => !v)}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-navy hover:bg-blue-50"
            >
              {open ? 'Show less' : 'Read more about the founder'}
              <ChevronDown aria-hidden className={cn('size-4 transition-transform', open && 'rotate-180')} />
            </button>
          )}
        </div>
      </div>
      <div id="founder-details" inert={!open} className={cn('grid transition-[grid-template-rows] duration-300', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="overflow-hidden">
          <dl className="mt-6 space-y-4 border-t border-line pt-6">
            {founder.details?.map(({ heading, text }) => (
              <div key={heading}>
                <dt className="text-sm font-bold text-navy">{heading}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

export function TeamSection() {
  return (
    <section id="team" aria-labelledby="team-title" tabIndex={-1} className="border-t border-line bg-white py-20 sm:py-28">
      <div className="shell">
        <SectionHeading id="team-title" eyebrow="Our People" title="Meet Our Founder & Trainers" description="The people who will guide learners of every age." />
        <Reveal className="mx-auto mt-14 max-w-3xl">
          <FounderCard />
        </Reveal>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((member, i) => (
            <li key={member.role}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <Card className="flex flex-col items-center text-center">
                  <Avatar member={member} className="mb-5 size-24" />
                  <Profile member={member} />
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
