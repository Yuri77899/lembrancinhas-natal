import { Fragment, useEffect, useRef } from 'react';
import { MARQUEE_IMAGES, RECEIVE_GROUPS } from '@/data/siteContent';
import { RowIcon } from './Icons';

const BASE = import.meta.env.BASE_URL;

interface MarqueeSectionProps {
  onOpenImage: (src: string, alt: string) => void;
}

export function MarqueeSection({ onOpenImage }: MarqueeSectionProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const mq = trackRef.current;
    if (!mq) return;

    function ritmo() {
      if (!mq) return;
      const metade = mq.scrollWidth / 2;
      mq.style.setProperty('--marquee-dur', `${Math.max(20, metade / 45)}s`);
    }

    ritmo();
    window.addEventListener('resize', ritmo, { passive: true });
    return () => window.removeEventListener('resize', ritmo);
  }, []);

  return (
    <section className="section section--tint" aria-labelledby="t-receber">
      <div className="wrap wrap--wide">
        <div className="sec-head">
          <h2 className="sec-title" id="t-receber" data-reveal="">
            📦 O Que Você Vai Receber
          </h2>
        </div>

        <div className="marquee" data-reveal="">
          <ul
            className="marquee__track"
            id="marquee"
            ref={trackRef}
            aria-label="Exemplos das lembrancinhas do kit"
          >
            {MARQUEE_IMAGES.map((item, idx) => (
              <li className="marquee__item" key={`orig-${idx}`}>
                <img
                  src={`${BASE}${item.src}`}
                  width={700}
                  height={700}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </li>
            ))}
            {MARQUEE_IMAGES.map((item, idx) => (
              <li className="marquee__item" key={`dup-${idx}`} aria-hidden="true">
                <img
                  src={`${BASE}${item.src}`}
                  width={700}
                  height={700}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </li>
            ))}
          </ul>
        </div>

        {RECEIVE_GROUPS.map((group) => (
          <Fragment key={group.title}>
            <h3 className="group-title" data-reveal="">
              <span aria-hidden="true">{group.emoji}</span>
              <span>{group.title}</span>
            </h3>
            <ul className="rows">
              {group.items.map((item) => (
                <li className="row" data-reveal="" key={item.text}>
                  <span className="row__ico" aria-hidden="true">
                    <RowIcon id={item.icon} />
                  </span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
            {group.previews && group.previews.length > 0 && (
              <div className="bonus-previews" data-reveal="">
                {group.previews.map((preview) => (
                  <button
                    type="button"
                    className="bonus-preview"
                    key={preview.src}
                    onClick={() => onOpenImage(`${BASE}${preview.src}`, preview.alt)}
                    aria-label={`Ampliar: ${preview.alt}`}
                  >
                    <img
                      src={`${BASE}${preview.src}`}
                      alt={preview.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="bonus-preview__cap">{preview.label}</span>
                  </button>
                ))}
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
