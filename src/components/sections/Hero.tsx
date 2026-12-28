import Link from 'next/link';
import HeroCanvas from '@/components/HeroCanvas';
import { BriefLink, Lines, vars } from '@/components/Text';
import type { SiteContent } from '@/lib/types';

export default function Hero({ hero, ui }: { hero: SiteContent['hero']; ui: SiteContent['ui'] }) {
  return (
    <section className="hero" id="hero" data-hero>
      <div className="hero-media" aria-hidden="true">
        <HeroCanvas />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner">
        <h1 className="hero-title reveal">
          <Lines lines={hero.title} />
        </h1>
        <p className="hero-sub fade" style={vars({ '--d': '.35s' })}>
          {hero.sub.map((part) => (part.strong ? <strong key={part.text}>{part.text}</strong> : part.text))}
        </p>
        <div className="hero-ctas fade" style={vars({ '--d': '.5s' })}>
          <BriefLink className="btn btn-solid"><span>{ui.startProject}</span></BriefLink>
          <Link className="btn btn-glass glass" href={hero.secondaryCta.href}><span>{hero.secondaryCta.label}</span></Link>
        </div>
        <ul className="hero-proof fade" style={vars({ '--d': '.65s' })}>
          {hero.proof.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div className="scroll-cue" aria-hidden="true"><i />{ui.scroll}</div>
    </section>
  );
}
