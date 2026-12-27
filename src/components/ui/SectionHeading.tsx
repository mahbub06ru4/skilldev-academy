import { cn } from '../../lib/cn';
import { Reveal } from './Reveal';

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
}

export function SectionHeading({ id, eyebrow, title, description, dark }: Props) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className={cn('text-xs font-bold tracking-[0.2em] uppercase', dark ? 'text-amber-400' : 'text-emerald-700')}>
        {eyebrow}
      </p>
      <h2 id={id} className={cn('mt-3 text-3xl font-extrabold sm:text-4xl lg:text-[2.75rem] lg:leading-tight', dark && 'text-white')}>
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', dark ? 'text-slate-300' : 'text-slate-600')}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
