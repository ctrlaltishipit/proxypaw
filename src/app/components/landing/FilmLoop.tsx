/**
 * FilmLoop: one short, silent loop cut from the ProxyPaw launch film (the founder's ProxyPaw-GIFs set,
 * 2 December 2026). Encoded from the 1600 x 900 GIFs into public/films/loops/<name>.{webm,mp4,jpg}: the same
 * picture, a fraction of the weight.
 *
 * - Nothing downloads until the clip is within 200 px of the screen (preload="none" plus a poster).
 * - It plays muted and loops while on screen, and pauses when it leaves.
 * - Under reduced motion it waits on its still, with a play button when `control` is on.
 * - `control` adds a pause/play button; leave it off when the clip sits inside another button (the service cards).
 * - `appNote` adds "App design, shown with sample data." under clips that show app screens, as the film guide asks.
 */
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { T } from './ui';

export const LOOP = {
  hero: 'proxypaw-hero',
  neighbours: 'proxypaw-01-trusted-neighbours-in-your-community',
  checked: 'proxypaw-02-checked-in-person-before-they-meet-your-pet',
  meet: 'proxypaw-03-free-meet-and-greet-at-your-door',
  book: 'proxypaw-04-book-in-30-seconds',
  live: 'proxypaw-05-watch-the-walk-live',
  cats: 'proxypaw-06-cats-stay-in-their-own-home',
  overnight: 'proxypaw-07-away-overnight-a-vetted-host',
  price: 'proxypaw-08-walks-from-149-70-percent-to-your-neighbour',
} as const;

interface Props {
  name: (typeof LOOP)[keyof typeof LOOP];
  alt: string;
  control?: boolean;
  appNote?: boolean;
  radius?: CSSProperties['borderRadius'];
  shadow?: boolean;
  caption?: ReactNode;
}

export default function FilmLoop({ name, alt, control = true, appNote = false, radius = 'clamp(18px, 2.4vw, 26px)', shadow = true, caption }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => { /* autoplay refused: the still stays, the button still works */ });
      else v.pause();
    }, { rootMargin: '200px 0px', threshold: 0 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  const toggle = () => { const v = ref.current; if (!v) return; if (v.paused) v.play().catch(() => {}); else v.pause(); };
  const base = `/films/loops/${name}`;

  return (
    <figure style={{ margin: 0 }}>
      <div style={{ position: 'relative', borderRadius: radius, overflow: 'hidden', background: '#e9efe3', boxShadow: shadow ? '0 26px 56px rgba(20,48,31,.14)' : undefined }}>
        <video
          ref={ref}
          muted loop playsInline preload="none"
          poster={`${base}.jpg`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={control ? toggle : undefined}
          aria-label={alt}
          style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', cursor: control ? 'pointer' : undefined, pointerEvents: control ? undefined : 'none' }}
        >
          <source src={`${base}.webm`} type="video/webm" />
          <source src={`${base}.mp4`} type="video/mp4" />
        </video>
        {control && (
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? 'Pause the clip' : 'Play the clip'}
            style={{ position: 'absolute', right: 10, bottom: 10, width: 36, height: 36, borderRadius: 18, border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.88)', boxShadow: '0 6px 16px rgba(20,48,31,.18)', color: T.ink }}
          >
            {playing
              ? <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden><rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor" /><rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor" /></svg>
              : <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden><path d="M3 1.5v11l9.5-5.5z" fill="currentColor" /></svg>}
          </button>
        )}
      </div>
      {(caption || appNote) && (
        <figcaption style={{ marginTop: 10, textAlign: 'center' }}>
          {caption}
          {appNote && <div style={{ fontSize: 12.5, color: T.muted2, marginTop: caption ? 6 : 0 }}>App design, shown with sample data.</div>}
        </figcaption>
      )}
    </figure>
  );
}
