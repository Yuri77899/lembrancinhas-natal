import { useEffect, useRef, useState } from 'react';
import { FAQ_ITEMS } from '@/data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const answerRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const syncOpenHeight = () => {
      if (!openId) return;
      const el = answerRefs.current[openId];
      if (el) {
        el.style.maxHeight = `${el.scrollHeight}px`;
      }
    };
    window.addEventListener('resize', syncOpenHeight, { passive: true });
    return () => window.removeEventListener('resize', syncOpenHeight);
  }, [openId]);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section section--tint" aria-labelledby="t-faq">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="sec-title" id="t-faq" data-reveal="">
            ❓ Perguntas Frequentes
          </h2>
        </div>

        <div className="faq">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const el = answerRefs.current[item.id];
            const maxHeight = isOpen ? `${el?.scrollHeight ?? 300}px` : '0px';

            return (
              <div
                className={`faq-item${isOpen ? ' open' : ''}`}
                data-reveal=""
                key={item.id}
              >
                <button
                  className="faq-q"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`a${item.id}`}
                  id={`q${item.id}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <span className="chev" aria-hidden="true" />
                </button>
                <div
                  className="faq-a"
                  id={`a${item.id}`}
                  role="region"
                  aria-labelledby={`q${item.id}`}
                  ref={(node) => {
                    answerRefs.current[item.id] = node;
                  }}
                  style={{ maxHeight }}
                >
                  <div className="faq-a__in">{item.answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
