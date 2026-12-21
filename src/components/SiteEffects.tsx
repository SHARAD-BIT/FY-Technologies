'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const EASE = 'cubic-bezier(.16, 1, .3, 1)';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Opacity of a word the reader has not reached yet. Matches .w in globals.css and stays readable. */
const DIM = 0.38;

/**
 * Every scroll and pointer effect on the site, in one place.
 * Renders nothing. It decorates the server-rendered markup and cleans up after itself,
 * and re-runs when the route changes so new pages get the same treatment.
 */
export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;
    const root = document.documentElement;
    // Next.js keeps pages the visitor has left in the document, hidden, so going back is instant.
    // Everything here works on the page that is on screen and ignores those.
    const parked = [...document.querySelectorAll('main')].filter((m) => m.getClientRects().length === 0);
    const onScreen = (el: Element) => !parked.some((m) => m.contains(el));
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)].filter(onScreen);
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => $$<T>(s, r)[0] ?? null;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const observers: IntersectionObserver[] = [];
    let alive = true;

    /* ---------- reveal on view ---------- */
    const revealIO = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        revealIO.unobserve(e.target);
      }
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' }); // fires when the top edge is 12% up the screen, however tall the element
    $$('.reveal, .fade').forEach((el) => {
      if (el.closest('[data-hero]')) return; // hero sections animate with CSS alone, before hydration
      revealIO.observe(el);
    });
    observers.push(revealIO);

    /* ---------- pause looping animations that are off screen ---------- */
    const animIO = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle('is-off', !e.isIntersecting);
    }, { rootMargin: '10% 0px' });
    $$('[data-anim]').forEach((el) => animIO.observe(el));
    observers.push(animIO);

    /* ---------- scroll-driven pieces ---------- */
    const hero = $('.hero');
    const heroMedia = $('.hero-media');
    const heroInner = $('.hero-inner');
    const device = $('.device');
    const stack = $$('.stack-card').map((card) => ({ card, inner: $('.stack-inner', card)!, dim: $('.stack-dim', card)! }));
    const scrubs = $$('[data-scrub]').map((el) => ({ el, words: $$('.w', el) }));
    const processEl = $('.process');
    const steps = $$('.step');
    const reel = $('.step-reel');
    const stepBar = $('.step-bar i');
    let activeStep = -1;
    let ticking = false;

    let heroH = hero?.offsetHeight ?? 0;
    const onFrame = () => {
      ticking = false;
      if (!alive) return;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const wide = window.innerWidth > 760;

      // ---- read phase: measure everything before touching any style
      const deviceRect = device && !reduced ? device.getBoundingClientRect() : null;
      const workRect = stack.length && !reduced && wide ? stack[0].card.parentElement!.getBoundingClientRect() : null;
      const stackTops = workRect && workRect.top < vh && workRect.bottom > 0
        ? stack.map((c) => ({ top: c.card.getBoundingClientRect().top, h: c.card.offsetHeight }))
        : null;
      const scrubRects = scrubs.map(({ el }) => el.getBoundingClientRect());
      const processRect = processEl && steps.length ? processEl.getBoundingClientRect() : null;
      const stepRects = processRect && processRect.top < vh && processRect.bottom > 0 ? steps.map((s) => s.getBoundingClientRect()) : null;

      // ---- write phase
      // hero: media draws in to a rounded card as it leaves
      if (hero && heroMedia && heroInner && !reduced && y < heroH) {
        const p = clamp(y / (heroH * 0.85));
        heroMedia.style.clipPath = `inset(${p * 6}vh ${p * 5}vw ${p * 8}vh ${p * 5}vw round ${p * 36}px)`;
        heroInner.style.opacity = String(clamp(1 - p * 1.5));
        heroInner.style.transform = `translate3d(0, ${p * -50}px, 0)`;
      }

      // browser frame tilts flat as it arrives
      if (device && deviceRect && deviceRect.top < vh * 1.2 && deviceRect.bottom > -vh * 0.2) {
        const p = clamp((vh - deviceRect.top) / (vh * 0.85));
        const e = 1 - Math.pow(1 - p, 3);
        device.style.transform = `rotateX(${(1 - e) * 24}deg) scale(${lerp(0.9, 1, e)})`;
      }

      // stacking cards: the one underneath sinks back and dims
      if (stackTops) {
        stack.forEach((c, i) => {
          const next = stackTops[i + 1];
          if (!next) return;
          const p = clamp(1 - (next.top - stackTops[i].top) / stackTops[i].h);
          c.inner.style.transform = `scale(${1 - p * 0.06})`;
          c.dim.style.opacity = String(p * 0.6);
        });
      }

      // word scrub
      scrubs.forEach(({ words }, k) => {
        const r = scrubRects[k];
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = reduced ? 1 : clamp((vh * 0.9 - r.top) / (vh * 0.5 + r.height * 0.6));
        const n = words.length;
        words.forEach((w, i) => { w.style.opacity = (DIM + (1 - DIM) * clamp(p * (n + 3) - i)).toFixed(3); });
      });

      // process: the step nearest the middle of the screen is the active one
      if (stepRects) {
        let best = 0, bestD = Infinity;
        stepRects.forEach((r, i) => {
          const d = Math.abs(r.top + r.height / 2 - vh * 0.52);
          if (d < bestD) { bestD = d; best = i; }
        });
        if (best !== activeStep) {
          activeStep = best;
          steps.forEach((s, i) => s.classList.toggle('is-active', i === best));
          if (reel) reel.style.transform = `translateY(${-best}em)`;
          if (stepBar) stepBar.style.width = `${((best + 1) / steps.length) * 100}%`;
        }
      }
    };
    const requestFrame = () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } };
    window.addEventListener('scroll', requestFrame, { passive: true, signal });
    window.addEventListener('resize', () => { heroH = hero?.offsetHeight ?? 0; requestFrame(); }, { signal });
    onFrame();

    /* ---------- glass sheen and row glow follow the pointer ---------- */
    if (finePointer) {
      $$('.glass, .row').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${e.clientX - r.left}px`);
          el.style.setProperty('--my', `${e.clientY - r.top}px`);
        }, { signal });
      });
    }

    /* ---------- tile tilt ---------- */
    if (finePointer && !reduced) {
      $$('[data-tilt]').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transition = 'transform .2s ease-out';
          el.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 6}deg)`;
        }, { signal });
        el.addEventListener('pointerleave', () => {
          el.style.transition = `transform .9s ${EASE}`;
          el.style.transform = '';
        }, { signal });
      });
    }

    /* ---------- cursor, cursor light, CTA lens ---------- */
    if (finePointer && !reduced) {
      const cursor = $('.cursor');
      const dot = $('.cursor-dot');
      const ring = $('.cursor-ring');
      const light = $('.cursor-light');
      const cta = $('.cta');
      const lens = $('.cta-lens');
      if (cursor && dot && ring && light) {
        const m = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const r = { x: m.x, y: m.y };
        const l = { x: 0, y: 0, tx: 0, ty: 0 };
        let started = false;

        const loop = () => {
          if (!alive) return;
          r.x = lerp(r.x, m.x, 0.16);
          r.y = lerp(r.y, m.y, 0.16);
          ring.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
          light.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
          if (lens) {
            l.x = lerp(l.x, l.tx, 0.09);
            l.y = lerp(l.y, l.ty, 0.09);
            lens.style.transform = `translate3d(${l.x}px, ${l.y}px, 0)`;
          }
          // a modal dialog sits in the top layer, above the custom cursor
          cursor.style.visibility = document.querySelector('dialog[open]') ? 'hidden' : '';
          requestAnimationFrame(loop);
        };

        window.addEventListener('pointermove', (e) => {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          m.x = e.clientX; m.y = e.clientY;
          if (!started) {
            started = true;
            r.x = m.x; r.y = m.y;
            root.classList.add('has-cursor', 'has-pointer');
            requestAnimationFrame(loop);
          }
          cursor.classList.add('on');
          dot.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
          const target = e.target as Element | null;
          cursor.classList.toggle('link', !!target?.closest?.('a, button, summary, label, input, textarea'));
        }, { passive: true, signal });
        document.addEventListener('pointerleave', () => cursor.classList.remove('on'), { signal });

        if (cta && lens) {
          cta.addEventListener('pointermove', (e) => {
            const b = cta.getBoundingClientRect();
            l.tx = e.clientX - b.left - lens.offsetWidth / 2;
            l.ty = e.clientY - b.top - lens.offsetHeight / 2;
            if (!lens.classList.contains('on')) { l.x = l.tx; l.y = l.ty; lens.classList.add('on'); }
          }, { signal });
          cta.addEventListener('pointerleave', () => lens.classList.remove('on'), { signal });
        }
      }
    }

    /* ---------- FAQ: animated open and close ---------- */
    $$<HTMLDetailsElement>('.qa').forEach((item) => {
      const summary = $('summary', item);
      const body = $('.qa-body', item);
      if (!summary || !body) return;
      let anim: Animation | null = null;
      summary.addEventListener('click', (e) => {
        if (reduced || !body.animate) return; // native toggle
        e.preventDefault();
        anim?.cancel();
        if (item.open && !item.classList.contains('closing')) {
          item.classList.add('closing');
          anim = body.animate({ height: [`${body.offsetHeight}px`, '0px'] }, { duration: 420, easing: EASE });
          anim.onfinish = () => { item.open = false; item.classList.remove('closing'); anim = null; };
        } else {
          item.classList.remove('closing');
          item.open = true;
          anim = body.animate({ height: ['0px', `${body.offsetHeight}px`] }, { duration: 560, easing: EASE });
          anim.onfinish = () => { anim = null; };
        }
      }, { signal });
    });

    return () => {
      alive = false;
      ac.abort();
      observers.forEach((o) => o.disconnect());
      root.classList.remove('has-cursor');
    };
  }, [pathname]);

  return null;
}
