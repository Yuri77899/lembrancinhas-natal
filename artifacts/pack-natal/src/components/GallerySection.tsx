import { CATEGORY_GALLERY } from '@/data/siteContent';

const BASE = import.meta.env.BASE_URL;

interface GallerySectionProps {
  onOpenImage: (src: string, alt: string) => void;
}

export function GallerySection({ onOpenImage }: GallerySectionProps) {
  return (
    <section className="section" aria-labelledby="t-galeria">
      <div className="wrap wrap--wide">
        <div className="sec-head">
          <h2 className="sec-title" id="t-galeria" data-reveal="">
            🎄 Galeria de Materiais — 8 Categorias (50 Modelos Cada)
          </h2>
        </div>

        <div className="gallery-grid">
          {CATEGORY_GALLERY.map((cat) => (
            <button
              type="button"
              className="gallery-card"
              data-reveal=""
              key={cat.title}
              onClick={() => onOpenImage(`${BASE}${cat.src}`, cat.alt)}
              aria-label={`Ampliar prévia: ${cat.title} (${cat.count})`}
            >
              <div className="gallery-card__img-wrap">
                <img
                  src={`${BASE}${cat.src}`}
                  alt={cat.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="gallery-card__meta">
                <span className="gallery-card__title">{cat.title}</span>
                <span className="gallery-card__count">{cat.count}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
