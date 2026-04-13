'use client';

import React, { useRef, useEffect, ElementType } from 'react';
import { gsap } from 'gsap';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: 'chars' | 'words';
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  textAlign?: React.CSSProperties['textAlign'];
  tag?: ElementType;
  onLetterAnimationComplete?: () => void;
}

const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delay = 40,
  duration = 0.6,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-50px',
  textAlign = 'center',
  tag = 'div',
  onLetterAnimationComplete,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const spansRef = useRef<HTMLSpanElement[]>([]);

  const units = splitType === 'chars' ? text.split('') : text.split(' ');

  useEffect(() => {
    const container = containerRef.current;
    const spans = spansRef.current.filter(Boolean);
    if (!container || spans.length === 0) return;

    gsap.set(spans, from);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(spans, {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              onComplete: onLetterAnimationComplete,
            });
            observer.unobserve(container);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [text, delay, duration, ease, threshold, rootMargin, from, to, onLetterAnimationComplete]);

  const Tag = tag as React.ElementType;

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={containerRef as any} className={className} style={{ textAlign }} aria-label={text}>
      {units.map((unit, i) => (
        <span
          key={i}
          ref={(el) => { if (el) spansRef.current[i] = el; }}
          style={{ display: 'inline-block' }}
          aria-hidden="true"
        >
          {unit === '' ? '\u00A0' : unit}
          {splitType === 'words' && i < units.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;
