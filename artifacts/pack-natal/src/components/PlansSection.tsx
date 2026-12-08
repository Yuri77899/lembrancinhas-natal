import {
  BASIC_PLAN_BONUSES,
  BASIC_PLAN_ITEMS,
  CHECKOUT_URLS,
  COMPLETE_PLAN_BONUSES,
  COMPLETE_PLAN_ITEMS,
  withCurrentParams,
} from '@/data/siteContent';
import { CheckIcon } from './Icons';

interface PlansSectionProps {
  onOpenUpsell: () => void;
}

export function PlansSection({ onOpenUpsell }: PlansSectionProps) {
  const basicHref = withCurrentParams(CHECKOUT_URLS.basic);
  const completeHref = withCurrentParams(CHECKOUT_URLS.complete);

  return (
    <section
      className="section section--tint"
      id="contribuicao"
      aria-labelledby="t-contrib"
    >
      <div className="wrap">
        <div className="sec-head">
          <h2 className="sec-title" id="t-contrib" data-reveal="">
            Escolha seu Plano
          </h2>
        </div>

        <div className="plans-grid">
          <article className="plan" data-reveal="">
            <h3 className="plan__name">Kit Básico</h3>
            <p className="plan__price">
              <small>R$</small>10<span className="cents">,99</span>
            </p>
            <ul className="plan__list">
              {BASIC_PLAN_ITEMS.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
              {BASIC_PLAN_BONUSES.map((bonus) => (
                <li className="bonus" key={bonus}>
                  <span className="mk" aria-hidden="true">
                    🎁
                  </span>
                  <span>{bonus}</span>
                </li>
              ))}
            </ul>
            <a
              className="btn btn--outline"
              data-upsell=""
              href={basicHref}
              onClick={(e) => {
                e.preventDefault();
                onOpenUpsell();
              }}
            >
              <span>QUERO O BÁSICO</span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
          </article>

          <article className="plan plan--best" data-reveal="">
            <span className="plan-badge">⭐ MAIS ESCOLHIDO</span>
            <h3 className="plan__name">Kit Completo</h3>
            <p className="plan__from">
              De <s>R$49,99</s> por apenas
            </p>
            <p className="plan__price">
              <small>R$</small>19<span className="cents">,90</span>
            </p>
            <p className="plan__off">
              <span>60% OFF</span>
            </p>
            <ul className="plan__list">
              {COMPLETE_PLAN_ITEMS.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
              {COMPLETE_PLAN_BONUSES.map((bonus) => (
                <li className="bonus" key={bonus}>
                  <span className="mk" aria-hidden="true">
                    🎁
                  </span>
                  <span>{bonus}</span>
                </li>
              ))}
            </ul>
            <a
              className="btn btn--grad"
              data-checkout=""
              href={completeHref}
              onClick={(e) => e.preventDefault()}
            >
              <span>QUERO O COMPLETO</span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
