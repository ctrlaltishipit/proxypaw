/**
 * FirstBookingFilm: the founder's 13-second animation of a first booking (2026-12-02): the neighbour at the
 * door, the free meet-and-greet, then day, time and duration in about 30 seconds, then the walk.
 * Supplied as a 12 MB GIF; served as a 0.6 MB WebM and a 0.9 MB MP4 (public/films/first-booking.*), which look
 * the same and load far faster on a phone.
 *
 * It plays muted and loops while it is on screen, and pauses when it leaves. Under reduced motion it waits on its
 * first frame with a play button. Shown once, under the three steps of How it works on the home page.
 */
import { useEffect, useRef, useState } from 'react';
import { T, head, body } from './ui';

export default function FirstBookingFilm({ caption = true }: { caption?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => { /* autoplay refused: the play button still works */ });
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  const toggle = () => { const v = ref.current; if (!v) return; if (v.paused) v.play().catch(() => {}); else v.pause(); };

  return (
    <figure style={{ margin: 0 }}>
      <div style={{ position: 'relative', borderRadius: 'clamp(18px, 2.4vw, 26px)', overflow: 'hidden', background: '#efe9df', boxShadow: '0 30px 60px rgba(20,48,31,.14)', border: `1px solid ${T.line}` }}>
        <video
          ref={ref}
          muted loop playsInline preload="metadata"
          poster="/films/first-booking.jpg"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={toggle}
          aria-label="Animation of a first ProxyPaw booking: a neighbour arrives for a free meet-and-greet at the door, then a walk is booked by picking a day, a time and a duration, and the dog goes out for the walk."
          style={{ display: 'block', width: '100%', aspectRatio: '720 / 406', objectFit: 'cover', cursor: 'pointer' }}
        >
          <source src="/films/first-booking.webm" type="video/webm" />
          <source src="/films/first-booking.mp4" type="video/mp4" />
        </video>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause the animation' : 'Play the animation'}
          style={{ position: 'absolute', right: 12, bottom: 12, width: 40, height: 40, borderRadius: 20, border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.88)', boxShadow: '0 6px 16px rgba(20,48,31,.18)', color: T.ink }}
        >
          {playing
            ? <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor" /><rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor" /></svg>
            : <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3 1.5v11l9.5-5.5z" fill="currentColor" /></svg>}
        </button>
      </div>
      {caption && (
        <figcaption style={{ display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap', justifyContent: 'center', marginTop: 14, textAlign: 'center' }}>
          <span style={{ fontFamily: head, fontWeight: 800, fontSize: 15.5, color: T.ink }}>Your first booking, start to walk.</span>
          <span style={{ fontFamily: body, fontSize: 14.5, color: T.sub }}>A free meet-and-greet at your door, then a walk booked in about 30 seconds.</span>
        </figcaption>
      )}
    </figure>
  );
}
