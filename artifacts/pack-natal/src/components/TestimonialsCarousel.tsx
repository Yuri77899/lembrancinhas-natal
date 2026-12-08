import { useCallback, useEffect, useRef, useState } from 'react';
import { TESTIMONIALS } from '@/data/siteContent';

const BASE = import.meta.env.BASE_URL;

export function TestimonialsCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const timerRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const dragRef = useRef({ down: false, startX: 0, startLeft: 0 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const isReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getOffsetOf = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return 0;
    const slides = track.querySelectorAll<HTMLLIElement>('.slide');
    const slide = slides[index];
    if (!slide) return 0;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const tr = track.getBoundingClientRect();
    const sr = slide.getBoundingClientRect();
    return track.scrollLeft + (sr.left - tr.left) - pad;
  }, []);

  const getCurrentIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    let best = 0;
    let dist = Infinity;
    for (let i = 0; i < TESTIMONIALS.length; i++) {
      const d = Math.abs(getOffsetOf(i) - track.scrollLeft);
      if (d < dist) {
        dist = d;
        best = i;
      }
    }
    return best;
  }, [getOffsetOf]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(TESTIMONIALS.length - 1, index));
      track.scrollTo({
        left: Math.max(0, getOffsetOf(clamped)),
        behavior: isReducedMotion() ? 'auto' : 'smooth',
      });
    },
    [getOffsetOf],
  );

  const stopAuto = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setActiveIndex(getCurrentIndex());
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 2);
    setCanNext(track.scrollLeft < maxScroll - 2);
  }, [getCurrentIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(sync);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!dragRef.current.down) return;
      e.preventDefault();
      track.scrollLeft = dragRef.current.startLeft - (e.clientX - dragRef.current.startX);
    };

    const handlePointerUp = () => {
      if (!dragRef.current.down) return;
      dragRef.current.down = false;
      track.classList.remove('grabbing');
      scrollToSlide(getCurrentIndex());
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    sync();

    if (!isReducedMotion()) {
      timerRef.current = window.setInterval(() => {
        if (pausedRef.current || document.hidden || !trackRef.current) return;
        const t = trackRef.current;
        if (t.scrollLeft >= t.scrollWidth - t.clientWidth - 2) {
          scrollToSlide(0);
        } else {
          scrollToSlide(getCurrentIndex() + 1);
        }
      }, 4200);
    }

    return () => {
      stopAuto();
      cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', sync);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [getCurrentIndex, scrollToSlide, stopAuto, sync]);

  const handlePointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType === 'touch' || !trackRef.current) return;
    dragRef.current = {
      down: true,
      startX: e.clientX,
      startLeft: trackRef.current.scrollLeft,
    };
    trackRef.current.classList.add('grabbing');
    stopAuto();
  };

  return (
    <section className="section" aria-labelledby="t-depo">
      <div className="wrap wrap--wide">
        <div className="sec-head">
          <h2 className="sec-title" id="t-depo" data-reveal="">
            💬 O Que Dizem de Nós
          </h2>
        </div>

        <div className="carousel" data-reveal="">
          <button
            className="car-btn car-prev"
            type="button"
            aria-label="Foto anterior"
            disabled={!canPrev}
            onClick={() => {
              stopAuto();
              scrollToSlide(getCurrentIndex() - 1);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 5-7 7 7 7" />
            </svg>
          </button>

          <ul
            className="track"
            id="track"
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label="Carrossel de fotos dos depoimentos"
            onPointerDown={handlePointerDown}
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
            onFocus={() => {
              pausedRef.current = true;
            }}
            onBlur={() => {
              pausedRef.current = false;
            }}
            onTouchStart={stopAuto}
          >
            {TESTIMONIALS.map((slide, idx) => (
              <li className="slide" key={idx}>
                <img
                  src={`${BASE}${slide.src}`}
                  width={800}
                  height={1422}
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </li>
            ))}
          </ul>

          <button
            className="car-btn car-next"
            type="button"
            aria-label="Próxima foto"
            disabled={!canNext}
            onClick={() => {
              stopAuto();
              scrollToSlide(getCurrentIndex() + 1);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>

          <div className="dots" id="dots">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`dot${idx === activeIndex ? ' on' : ''}`}
                aria-label={`Ir para a foto ${idx + 1}`}
                aria-current={idx === activeIndex ? 'true' : 'false'}
                onClick={() => {
                  stopAuto();
                  scrollToSlide(idx);
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
