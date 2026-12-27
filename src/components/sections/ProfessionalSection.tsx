import { Check } from 'lucide-react';
import { useState } from 'react';
import { audiences, courses, type Audience } from '../../data/courses';
import { site } from '../../data/site';
import { useBooking } from '../../hooks/useBooking';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';
import { Tabs } from '../ui/Tabs';

const TBA = 'To be announced';

export function ProfessionalSection() {
  const [audience, setAudience] = useState<Audience>('freelancers');
  const book = useBooking();

  return (
    <section id="professional" aria-labelledby="professional-title" tabIndex={-1} className="border-b border-line bg-white py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          id="professional-title"
          eyebrow="For Adult Learners"
          title="Professional Courses"
          description={`Proposed courses for freelancers and working professionals, planned for ${site.adultHours} and run separately from our children’s classes.`}
        />
        <div className="mt-12">
          <Tabs label="Course audience" tabs={audiences} active={audience} onChange={setAudience} />
        </div>
        <div role="tabpanel" id={`panel-${audience}`} aria-labelledby={`tab-${audience}`} tabIndex={0} className="mt-10 grid gap-6 rounded-3xl sm:grid-cols-2 xl:grid-cols-4">
          {courses.filter((c) => c.audience === audience).map(({ title, icon: Icon, learn, duration, level, classTimes }) => (
            <Card key={title} className="flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-blue-100 text-royal"><Icon aria-hidden className="size-6" /></span>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">Proposed</span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {learn.map((item) => (
                  <li key={item} className="flex gap-2"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-700" />{item}</li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <dl className="space-y-1 border-t border-line pt-4 text-xs">
                  {[['Duration', duration], ['Level', level], ['Class times', classTimes ?? site.adultHours]].map(([term, value]) => (
                    <div key={term} className="flex justify-between gap-3">
                      <dt className="text-slate-500">{term}</dt>
                      <dd className="text-right font-semibold text-navy">{value ?? TBA}</dd>
                    </div>
                  ))}
                </dl>
                <Button size="sm" className="mt-5 w-full" onClick={() => book({ kind: 'course', course: title })}>
                  Enquire<span className="sr-only"> about {title}</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
