import * as m from 'motion/react-m';
import { useId, useRef, type KeyboardEvent } from 'react';
import { cn } from '../../lib/cn';

interface Tab<T extends string> {
  id: T;
  label: string;
  hint: string;
}

interface Props<T extends string> {
  label: string;
  tabs: Tab<T>[];
  active: T;
  onChange: (id: T) => void;
}

/** ARIA tablist with arrow-key navigation. Pair with a panel id of `panel-{tab id}`. */
export function Tabs<T extends string>({ label, tabs, active, onChange }: Props<T>) {
  const pillId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className="mx-auto grid max-w-2xl gap-1 rounded-3xl border border-line bg-white p-1.5 shadow-soft sm:grid-cols-2">
      {tabs.map((tab, i) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn('relative rounded-[1.1rem] px-4 py-3 text-center transition-colors', selected ? 'text-white' : 'text-navy hover:bg-slate-50')}
          >
            {selected && <m.span layoutId={pillId} className="absolute inset-0 rounded-[1.1rem] bg-royal" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            <span className="relative block text-sm font-bold">{tab.label}</span>
            <span className={cn('relative block text-xs', selected ? 'text-blue-100' : 'text-slate-500')}>{tab.hint}</span>
          </button>
        );
      })}
    </div>
  );
}
