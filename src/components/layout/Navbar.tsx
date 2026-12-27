import { Menu, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import { navLinks, site } from '../../data/site';
import { useBooking } from '../../hooks/useBooking';
import { useScrolled } from '../../hooks/useScrolled';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(8);
  const book = useBooking();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header className={cn('sticky top-0 z-40 border-b backdrop-blur-xl transition', scrolled || open ? 'border-line bg-white/90 shadow-soft' : 'border-transparent bg-ivory/70')}>
      <nav aria-label="Main" className="shell flex h-18 items-center justify-between gap-4">
        <a href="#top" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="rounded-full px-2 py-2 text-[0.8125rem] whitespace-nowrap xl:px-4 xl:text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy">{l.label}</a>
            </li>
          ))}
        </ul>
        <Button size="sm" className="max-lg:hidden" onClick={() => book()}>Book Free Trial</Button>
        <button
          ref={toggle}
          type="button"
          className="grid size-11 place-items-center rounded-full border border-line bg-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="shell max-h-[calc(100dvh-4.5rem)] overflow-y-auto pb-6">
              <ul className="divide-y divide-line">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} onClick={() => setOpen(false)} className="block py-4 text-lg font-semibold text-navy">{l.label}</a>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="mt-4 w-full" onClick={() => { setOpen(false); book(); }}>Book Free Trial</Button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
