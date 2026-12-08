import { useEffect, useRef } from 'react';
import {
  CHECKOUT_URLS,
  COMPLETE_PLAN_BONUSES,
  COMPLETE_PLAN_ITEMS,
  withCurrentParams,
} from '@/data/siteContent';
import { CheckIcon, CrossIcon } from './Icons';

interface UpsellModalProps {
  open: boolean;
  onClose: () => void;
}

export function UpsellModal({ open, onClose }: UpsellModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const yesRef = useRef<HTMLAnchorElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
      if (boxRef.current) boxRef.current.scrollTop = 0;
      yesRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      prevFocusRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables =
          modalRef.current.querySelectorAll<HTMLElement>('button, a[href]');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const discountHref = withCurrentParams(CHECKOUT_URLS.upsellDiscount);
  const basicHref = withCurrentParams(CHECKOUT_URLS.basic);

  return (
    <div
      className={`up${open ? ' on' : ''}`}
      id="upsell"
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="up-title"
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === modalRef.current) onClose();
      }}
    >
      <div className="up__box" ref={boxRef}>
        <button
          className="up__close"
          type="button"
          aria-label="Fechar"
          onClick={onClose}
        >
          <CrossIcon />
        </button>

        <h2 className="up__title" id="up-title">
          QUE TAL UM DESCONTO?
        </h2>
        <p className="up__sub">
          Leve o Pacote Completo com um desconto especial, disponível somente nessa
          página.
        </p>

        <p className="up__price">
          <span className="up__from">R$19,90</span>
          <span className="up__to">
            <small>R$</small>14<span className="cents">,90</span>
          </span>
        </p>

        <ul className="up__list">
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
          ref={yesRef}
          className="btn btn--grad up__yes"
          data-checkout=""
          href={discountHref}
          onClick={(e) => e.preventDefault()}
        >
          QUERO O DESCONTO
        </a>
        <a
          className="up__no"
          data-checkout=""
          href={basicHref}
          onClick={(e) => e.preventDefault()}
        >
          NÃO QUERO O DESCONTO
        </a>
      </div>
    </div>
  );
}
