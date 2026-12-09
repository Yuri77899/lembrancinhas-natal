import { useEffect, useMemo, useState } from 'react';
import { FaqSection } from '@/components/FaqSection';
import { CrossIcon, ShieldCheckIcon } from '@/components/Icons';
import { MarqueeSection } from '@/components/MarqueeSection';
import { PlansSection } from '@/components/PlansSection';
import { UpsellModal } from '@/components/UpsellModal';

const BASE = import.meta.env.BASE_URL;

function formatTodayOfferDate(): string {
  const d = new Date();
  const dd = (n: number) => (n < 10 ? '0' : '') + n;
  return `${dd(d.getDate())}/${dd(d.getMonth() + 1)}/${String(d.getFullYear()).slice(-2)}`;
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [upsellOpen, setUpsellOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const offerDate = useMemo(() => formatTodayOfferDate(), []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightbox]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');

    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            const parent = el.parentElement;
            const idx = parent
              ? Array.prototype.indexOf.call(parent.children, el)
              : 0;
            el.style.transitionDelay = `${Math.min(idx * 60, 300)}ms`;
            el.classList.add('vis');
            io.unobserve(el);
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
      );
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    } else {
      els.forEach((el) => el.classList.add('vis'));
      return undefined;
    }
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight || 1;
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      setProgress(pct);
      ticking = false;
    };
    const listener = () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    };
    window.addEventListener('scroll', listener, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', listener);
  }, []);

  const scrollToPlans = () => {
    const el = document.getElementById('contribuicao');
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const y = el.getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({
      top: Math.max(0, y),
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <div
        className="progress"
        id="progress"
        role="progressbar"
        aria-label="Progresso de leitura"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        style={{ width: `${progress}%` }}
      />

      {/* TARJA DE OFERTA */}
      <p className="alert-bar">
        ⚠️ Oferta válida somente até o dia <span id="data-oferta">{offerDate}</span>
      </p>

      {/* HERO */}
      <header className="hero" id="topo">
        <div className="wrap">
          <div className="mockup" id="mockup">
            <img
              className="mockup__img"
              src={`${BASE}hero-natal-400-720.webp`}
              srcSet={`${BASE}hero-natal-400-480.webp 480w, ${BASE}hero-natal-400-720.webp 720w, ${BASE}hero-natal-400.webp 941w`}
              sizes="(min-width: 768px) 440px, min(420px, 92vw)"
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              width={941}
              height={1672}
              alt="400 Modelos de Lembrancinhas de Natal prontas para imprimir: caixinhas de bombom de Papai Noel, rena, boneco de neve, árvore e presépio, cartões de Feliz Natal e embalagens natalinas. É só imprimir, recortar e montar"
            />
          </div>

          <button
            className="btn btn--grad btn--lg js-cta"
            type="button"
            data-reveal=""
            onClick={scrollToPlans}
          >
            <span>QUERO MEU ACESSO</span>
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </header>

      <main>
        {/* O QUE VOCÊ VAI RECEBER */}
        <MarqueeSection
          onOpenImage={(src, alt) => setLightbox({ src, alt })}
        />

        {/* CONTRIBUIÇÃO */}
        <PlansSection onOpenUpsell={() => setUpsellOpen(true)} />

        {/* GARANTIA */}
        <section className="section" aria-labelledby="t-garantia">
          <div className="wrap">
            <div className="guarantee" data-reveal="">
              <span className="shield" aria-hidden="true">
                <ShieldCheckIcon />
              </span>
              <h3 id="t-garantia">🛡️ Garantia Incondicional de 7 Dias</h3>
              <p>
                Se dentro do prazo de 7 dias você entender que o material não é para
                você, basta solicitar o reembolso.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FaqSection />

        {/* CTA FINAL */}
        <section className="section" aria-labelledby="t-final">
          <div className="wrap">
            <div className="final" data-reveal="">
              <img
                className="final__img"
                src={`${BASE}img/produto/01-capa-quadrada.webp`}
                width={1600}
                height={1600}
                loading="lazy"
                decoding="async"
                alt="400 Lembrancinhas de Natal para imprimir, recortar e presentear mais 5 bônus"
              />
              <h2 id="t-final">
                🎄 400 Lembrancinhas de Natal Prontas para Imprimir
              </h2>
              <p>
                400 modelos divididos em 8 categorias com 50 modelos cada, mais os 5
                bônus completos prontos para imprimir, recortar e presentear.
              </p>
              <button
                className="btn btn--grad btn--lg js-cta"
                type="button"
                onClick={scrollToPlans}
              >
                <span>QUERO MEU KIT AGORA</span>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* POPUP DE DESCONTO */}
      <UpsellModal open={upsellOpen} onClose={() => setUpsellOpen(false)} />

      {/* LIGHTBOX DE PRÉVIA */}
      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label="Fechar prévia"
            onClick={() => setLightbox(null)}
          >
            <CrossIcon />
          </button>
          <img
            className="lightbox__img"
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* RODAPÉ */}
      <footer className="footer">
        <div className="wrap">
          <p className="footer__logo">
            <i aria-hidden="true" /> Natal
          </p>
          <p>© 2026 — Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}
