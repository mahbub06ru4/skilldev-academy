import { FolderKanban, MonitorPlay, Scale } from 'lucide-react';
import { Card } from '../ui/Card';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const features = [
  { icon: MonitorPlay, tone: 'bg-blue-100 text-royal', title: 'Live Mentors + Smart Recorded Labs', text: 'Small-group interactive learning sessions, supported by bite-sized recorded lessons and guided practice.' },
  { icon: Scale, tone: 'bg-emerald-100 text-emerald-700', title: 'Balanced Learning Without Extra Pressure', text: 'Hands-on, project-based learning that complements school subjects and fits beside a job, without unnecessary exam stress.' },
  { icon: FolderKanban, tone: 'bg-amber-100 text-amber-700', title: 'Monthly Learning Portfolios', text: 'Showcase learner progress through learning milestones, coding projects, recitation progress where appropriate, and mentor feedback.' },
];

export function WhySkillDevSection() {
  return (
    <section aria-labelledby="why-title" className="py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          id="why-title"
          eyebrow="The SkillDev Advantage"
          title="We Don’t Replace Your School or Job—We Supercharge Your Growth."
          description="School builds the academic foundation and work builds experience. SkillDev Academy complements both with meaningful skills, personalized guidance, and practical learning."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, tone, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <Card>
                <span className={`grid size-14 place-items-center rounded-2xl ${tone}`}><Icon aria-hidden className="size-7" /></span>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          This describes our planned learning model. Please ask us what is currently available for your child’s grade or your chosen course.
        </p>
      </div>
    </section>
  );
}
