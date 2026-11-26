import type { ServicePrice } from '$lib/content/types';

export const NBSP = ' ';

function num(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

/** 1999 → „1 999 Kč“ (nezlomitelné mezery) */
export function kc(n: number): string {
  return `${num(n)}${NBSP}Kč`;
}

/** 2000, 2500 → „2 000 – 2 500 Kč“ */
export function kcRange(min: number, max: number): string {
  return min === max ? kc(min) : `${num(min)} – ${num(max)}${NBSP}Kč`;
}

/** cena v ceníku: rozsah („2 000 – 2 500 Kč“), „zdarma“ nebo „dle domluvy“ */
export function priceRange(p: ServicePrice): string {
  if (p.onRequest) return `dle${NBSP}domluvy`;
  if (p.max === 0) return 'zdarma';
  return kcRange(p.min, p.max);
}

/** krátká cena: „od 2 000 Kč“ u rozsahu */
export function priceFrom(p: ServicePrice): string {
  if (p.onRequest) return `dle${NBSP}domluvy`;
  if (p.max === 0) return 'zdarma';
  return p.min === p.max ? kc(p.min) : `od${NBSP}${kc(p.min)}`;
}

/** nahradí nezlomitelné mezery běžnými (pro e-mail) */
export function plain(s: string): string {
  return s.split(NBSP).join(' ');
}

/** +420727964649 → „727 964 649“ */
export function phoneLocal(e164: string): string {
  const d = e164.replace(/\D/g, '').replace(/^420/, '');
  return d.replace(/(\d{3})(?=\d)/g, `$1${NBSP}`);
}

/** +420727964649 → „+420 727 964 649“ */
export function phoneIntl(e164: string): string {
  return `+420${NBSP}${phoneLocal(e164)}`;
}
