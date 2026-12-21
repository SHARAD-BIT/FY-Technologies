import Link from 'next/link';
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import type { Line, TextPart } from '@/lib/types';

/** Inline CSS custom properties, typed. */
export const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties;

/** Heading lines that slide up one after another. */
export function Lines({ lines }: { lines: Line[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="line" style={i ? vars({ '--l': i }) : undefined}>
            <span className={line.chrome ? 'line-in chrome' : 'line-in'}>{line.text}</span>
          </span>
        </Fragment>
      ))}
    </>
  );
}

/** Text split into words on the server, so the scroll effect only has to fade them. */
export function Scrub({ parts }: { parts: TextPart[] }) {
  return (
    <>
      {parts.map((part, i) => {
        const words = part.text.trim().split(/\s+/).map((word, j) => (
          <Fragment key={j}>
            <span className={part.chrome ? 'w chrome' : 'w'}>{word}</span>{' '}
          </Fragment>
        ));
        return part.strong ? <strong key={i}>{words}</strong> : <Fragment key={i}>{words}</Fragment>;
      })}
    </>
  );
}

/**
 * A link that opens the project brief. BriefDialog catches the click before the router does;
 * without JavaScript it is a plain link to the contact section.
 */
export function BriefLink({ className, preset, children }: { className?: string; preset?: string; children: ReactNode }) {
  return (
    <Link className={className} href="/#contact" data-brief={preset ?? ''}>
      {children}
    </Link>
  );
}

/** Structured data for search engines. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
