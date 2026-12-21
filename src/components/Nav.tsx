'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { NavLink } from '@/lib/types';

type Props = {
  mark: string;
  rest: string;
  links: NavLink[];
  cta: string;
  labels: { home: string; primary: string; open: string; close: string };
};

export default function Nav({ mark, rest, links, cta, labels }: Props) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  // A section is current on its own page and on the pages beneath it.
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' as const : undefined);

  // The sheet and burger are styled from a class on <html>.
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    return () => document.documentElement.classList.remove('menu-open');
  }, [open]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last + 4 && y > 240) setHidden(true);
      else if (y < last - 4 || y < 240) setHidden(false);
      last = y;
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header className={hidden && !open ? 'nav hide' : 'nav'} id="nav">
        <div className="nav-bar glass">
          <Link className="logo" href="/" title={labels.home} onClick={close}>
            <Image src="/fy-mark.png" alt={`${mark} ${rest}`} width={426} height={279} sizes="52px" className="logo-img" priority />
          </Link>
          <nav className="nav-links" aria-label={labels.primary}>
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)}>{l.label}</Link>
            ))}
          </nav>
          <div className="nav-side">
            <Link className="btn btn-solid btn-sm" href="/contact" data-brief="" onClick={close}>
              <span>{cta}</span>
            </Link>
            <button
              className="nav-burger"
              type="button"
              aria-label={open ? labels.close : labels.open}
              aria-expanded={open}
              aria-controls="sheet"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className="sheet" id="sheet" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className="sheet-inner glass">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)} onClick={close}>{l.label}</Link>
          ))}
          <Link className="btn btn-solid sheet-cta" href="/contact" data-brief="" onClick={close}>
            <span>{cta}</span>
          </Link>
        </div>
      </div>
    </>
  );
}
