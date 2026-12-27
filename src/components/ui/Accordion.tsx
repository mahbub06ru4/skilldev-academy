import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '../../lib/cn';

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <div key={item.q} className={cn('transition-colors', expanded && 'bg-emerald-50/50')}>
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={expanded}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold sm:px-7"
              >
                {item.q}
                <Plus
                  aria-hidden
                  className={cn('size-5 shrink-0 text-emerald-700 transition-transform duration-300', expanded && 'rotate-45')}
                />
              </button>
            </h3>
            <div
              id={`${id}-p${i}`}
              role="region"
              aria-labelledby={`${id}-b${i}`}
              inert={!expanded}
              className={cn('grid transition-[grid-template-rows] duration-300', expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-6 leading-relaxed text-slate-600 sm:px-7">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
