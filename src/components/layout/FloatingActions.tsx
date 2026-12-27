import { ArrowUp } from 'lucide-react';
import { useBooking } from '../../hooks/useBooking';
import { useScrolled } from '../../hooks/useScrolled';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { WhatsAppButton } from '../ui/WhatsAppButton';

/** Back-to-top button, plus the sticky booking bar on small screens. */
export function FloatingActions() {
  const visible = useScrolled(700);
  const book = useBooking();
  return (
    <>
      <button
        type="button"
        aria-label="Back to top"
        inert={!visible}
        onClick={() => {
          window.scrollTo({ top: 0 });
          document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true });
        }}
        className={cn(
          'fixed right-4 bottom-24 z-30 grid size-12 place-items-center rounded-full bg-navy text-white shadow-lift transition lg:right-8 lg:bottom-8',
          visible ? 'opacity-100' : 'translate-y-3 opacity-0',
        )}
      >
        <ArrowUp aria-hidden className="size-5" />
      </button>
      <div
        inert={!visible}
        className={cn(
          'fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 border-t border-line bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition lg:hidden',
          visible ? 'translate-y-0' : 'translate-y-full',
        )}
      >
        <Button size="sm" onClick={() => book()}>Book Trial</Button>
        <WhatsAppButton size="sm" variant="secondary" label="WhatsApp" />
      </div>
    </>
  );
}
