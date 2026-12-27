import { Mail, MessageCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { tracks } from '../../data/curriculum';
import { navLinks, site } from '../../data/site';
import { inquiryMessage, isWhatsAppConfigured, whatsappUrl } from '../../lib/whatsapp';
import { Logo } from '../ui/Logo';

const link = 'inline-flex min-h-8 items-center gap-2 hover:text-white';

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-bold tracking-widest text-white uppercase">{title}</h2>
      <ul className="mt-4 space-y-2 text-sm">{children}</ul>
    </div>
  );
}

export function Footer({ onSelectTrack }: { onSelectTrack: (id: (typeof tracks)[number]['id']) => void }) {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="shell grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr_1.2fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{site.tagline}. Online learning for KG to Class 8, with proposed courses for job seekers and professionals.</p>
        </div>
        <Column title="Explore">
          {navLinks.map((l) => <li key={l.id}><a className={link} href={`#${l.id}`}>{l.label}</a></li>)}
        </Column>
        <Column title="Programs">
          {tracks.map((t) => (
            <li key={t.id}>
              <a className={link} href="#programs" onClick={() => onSelectTrack(t.id)}>{t.shortTitle} ({t.grades})</a>
            </li>
          ))}
          <li><a className={link} href="#professional">Professional Courses</a></li>
        </Column>
        <Column title="Contact">
          <li>
            {isWhatsAppConfigured ? (
              <a className={link} href={whatsappUrl(inquiryMessage)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden className="size-4" />+{site.whatsappNumber}</a>
            ) : (
              <span className={`${link} text-slate-400`}><MessageCircle aria-hidden className="size-4" />WhatsApp: coming soon</span>
            )}
          </li>
          <li>
            {site.email ? (
              <a className={`${link} break-all`} href={`mailto:${site.email}`}><Mail aria-hidden className="size-4 shrink-0" />{site.email}</a>
            ) : (
              <span className={`${link} text-slate-400`}><Mail aria-hidden className="size-4" />Email: coming soon</span>
            )}
          </li>
        </Column>
        <Column title="Social Links">
          {site.socials.map((s) => (
            <li key={s.label}>
              {s.url ? (
                <a className={link} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
              ) : (
                <span className={`${link} text-slate-400`}>{s.label}: coming soon</span>
              )}
            </li>
          ))}
        </Column>
      </div>
      <div className="border-t border-white/10">
        <div className="shell space-y-2 py-6 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>“Cambridge-aligned” describes our approach to concept reinforcement. It does not indicate affiliation with or accreditation by Cambridge.</p>
        </div>
      </div>
    </footer>
  );
}
