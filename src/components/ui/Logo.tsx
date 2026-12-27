import { cn } from '../../lib/cn';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="8" y="8" width="32" height="32" rx="7" fill="#1e3a8a" />
      <rect x="8" y="8" width="32" height="32" rx="7" fill="#1e3a8a" transform="rotate(45 24 24)" />
      <path d="M14 29l10-10 10 10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 34.5l6-6 6 6" fill="none" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="12.5" r="3" fill="#f59e0b" />
    </svg>
  );
}

export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-10" />
      <span className={cn('font-display text-lg leading-none font-extrabold tracking-tight whitespace-nowrap', light ? 'text-white' : 'text-navy')}>
        SkillDev <span className={light ? 'text-emerald-400' : 'text-emerald-700'}>Academy</span>
      </span>
    </span>
  );
}
