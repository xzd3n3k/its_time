/**
 * Pravidla objednávky – čistá logika nad katalogem služeb (bez UI).
 * Pravidla jsou v datech každé služby (`service.rules`), takže je půjde měnit z adminu.
 */
import type { Catalog, Service } from '$lib/content/types';
import { kc, kcRange, NBSP, plain, priceFrom } from '$lib/format';

export type Selection = ReadonlySet<string>;

export interface OptionState {
  disabled: boolean;
  label: string;
  priceLabel: string;
  note: string;
  min: number;
  max: number;
}

export interface OrderGroup {
  id: string;
  title: string;
  options: Service[];
}

export interface OrderSummary {
  any: boolean;
  text: string;
  /** řádky pro e-mail: „Název (cena)“ */
  lines: string[];
}

export function createOrder(catalog: Catalog) {
  const options = catalog.services.filter((s) => s.showInOrder);
  const byId = new Map(options.map((s) => [s.id, s]));
  const packageIds = options.filter((s) => s.rules.isPackage).map((s) => s.id);

  const groups: OrderGroup[] = [...catalog.categories]
    .sort((a, b) => a.orderSortOrder - b.orderSortOrder)
    .map((c) => ({ id: c.id, title: c.orderTitle, options: options.filter((s) => s.categoryId === c.id) }))
    .filter((g) => g.options.length > 0);

  const hasPackage = (sel: Selection) => packageIds.some((id) => sel.has(id));

  function state(s: Service, sel: Selection): OptionState {
    const blocked = s.rules.blockedBy.some((id) => sel.has(id));
    const missingPackage = s.rules.requiresPackage && !hasPackage(sel);
    const up = s.rules.upgrade && sel.has(s.rules.upgrade.with) ? s.rules.upgrade : null;

    let note = s.orderNote ?? '';
    if (blocked) note = s.rules.blockedNote ?? 'nelze kombinovat s vybranou službou';
    else if (up) note = up.note;

    return {
      disabled: blocked || missingPackage,
      label: up ? up.label : (s.orderLabel ?? s.name),
      priceLabel: up ? `+${NBSP}${kc(up.price)}` : priceFrom(s.price),
      note,
      min: up ? up.price : s.price.min,
      max: up ? up.price : s.price.max,
    };
  }

  /** odstraní z výběru nedostupné volby (opakuje, dokud se výběr mění) */
  function normalize(sel: Selection): Set<string> {
    const next = new Set([...sel].filter((id) => byId.has(id)));
    let changed = true;
    while (changed) {
      changed = false;
      for (const id of next) {
        if (state(byId.get(id)!, next).disabled) {
          next.delete(id);
          changed = true;
        }
      }
    }
    return next;
  }

  function toggle(sel: Selection, id: string, checked: boolean): Set<string> {
    const s = byId.get(id);
    const next = new Set(sel);
    if (!s) return normalize(next);
    if (checked) {
      if (state(s, next).disabled) return normalize(next);
      next.add(id);
      for (const ex of s.rules.excludes) next.delete(ex);
    } else {
      next.delete(id);
    }
    return normalize(next);
  }

  function summarize(sel: Selection): OrderSummary {
    let min = 0;
    let max = 0;
    let ask = false;
    const lines: string[] = [];

    for (const s of groups.flatMap((g) => g.options)) {
      if (!sel.has(s.id)) continue;
      const st = state(s, sel);
      min += st.min;
      max += st.max;
      if (s.price.onRequest) ask = true;
      lines.push(plain(`${st.label} (${st.priceLabel})`));
    }

    if (!lines.length) return { any: false, text: 'Vyberte služby výše', lines };
    const text = ask && max === 0 ? 'Cena dle domluvy' : kcRange(min, max) + (ask ? ' + poukaz' : '');
    return { any: true, text, lines };
  }

  return { groups, state, toggle, summarize, has: (id: string) => byId.has(id) };
}
