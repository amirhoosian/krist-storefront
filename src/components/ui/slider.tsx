'use client';

import { Children, useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ArrowLeft } from '@/components/icons';
import { Button } from '@/components/ui/button';

export type SliderNavigation = {
  canPrevious: boolean;
  canNext: boolean;
  previous: () => void;
  next: () => void;
  previousLabel: string;
  nextLabel: string;
};

type SliderProps = {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
  trackClassName?: string;
  slideClassName?: string;
  previousLabel: string;
  nextLabel: string;
  renderHeader?: (navigation: SliderNavigation) => ReactNode;
};

type SliderControlsProps = Omit<SliderNavigation, 'previous' | 'next'> & {
  onPrevious: () => void;
  onNext: () => void;
};

export function SliderControls({ canPrevious, canNext, previousLabel, nextLabel, onPrevious, onNext }: SliderControlsProps) {
  return <div className="slider-controls" aria-label={`${previousLabel} / ${nextLabel}`}>
    <Button variant="unstyled" iconOnly className="slider-control slider-control--previous" disabled={!canPrevious} aria-label={previousLabel} onClick={onPrevious}><ArrowLeft size={16} /></Button>
    <Button variant="unstyled" iconOnly className="slider-control slider-control--next" disabled={!canNext} aria-label={nextLabel} onClick={onNext}><ArrowLeft size={16} className="scale-x-[-1]" /></Button>
  </div>;
}

export function Slider({ children, ariaLabel, className = '', trackClassName = '', slideClassName = '', previousLabel, nextLabel, renderHeader }: SliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const syncNavigation = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanPrevious(track.scrollLeft > 2);
    setCanNext(track.scrollLeft < maxScroll - 2);
  }, []);
  const move = useCallback((direction: 'previous' | 'next') => {
    const track = trackRef.current;
    if (!track) return;
    const current = track.scrollLeft;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const target = direction === 'next' ? Math.min(maxScroll, current + track.clientWidth) : Math.max(0, current - track.clientWidth);
    if (target === current) return;
    track.scrollTo({ left: target, behavior: 'smooth' });
  }, []);
  const navigation: SliderNavigation = { canPrevious, canNext, previous: () => move('previous'), next: () => move('next'), previousLabel, nextLabel };

  useEffect(() => {
    syncNavigation();
    const track = trackRef.current;
    const resizeObserver = track && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncNavigation) : undefined;
    if (track) {
      track.addEventListener('scroll', syncNavigation, { passive: true });
      resizeObserver?.observe(track);
    }
    return () => {
      track?.removeEventListener('scroll', syncNavigation);
      resizeObserver?.disconnect();
    };
  }, [syncNavigation]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' && canNext) { event.preventDefault(); move('next'); }
    if (event.key === 'ArrowLeft' && canPrevious) { event.preventDefault(); move('previous'); }
  };

  return <section className={`slider ${className}`} aria-label={ariaLabel}>
    {renderHeader?.(navigation)}
    <div id={`slider-track-${trackId}`} ref={trackRef} className={`slider__track ${trackClassName}`} tabIndex={0} role="region" aria-label={ariaLabel} onKeyDown={handleKeyDown}>
      {Children.toArray(children).map((child, index) => <div className={`slider__slide ${slideClassName}`} key={index}>{child}</div>)}
    </div>
  </section>;
}
