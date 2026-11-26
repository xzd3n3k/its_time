/**
 * Jediný zdroj cen pro celý web (ceník, úvod, objednávka).
 * Při změně ceníku stačí upravit hodnoty zde.
 */
export const price = {
  myti: 1999,
  mytiUpgrade: 999,
  interier: 2499,
  venekVnitrek: 3499,
  tepovaniMin: 2000,
  tepovaniMax: 2500,
  impregnaceMin: 1500,
  impregnaceMax: 2000,
  okna: 2999,
  zimni: 4999,
  jednokrokove: 7000,
  keramikaZakladni: 12000,
  keramikaDlouhodoba: 20000,
} as const;

export const NBSP = ' ';

/** 1999 → „1 999 Kč“ (s nezlomitelnými mezerami) */
export function kc(n: number): string {
  return `${num(n)}${NBSP}Kč`;
}

/** 2000, 2500 → „2 000 – 2 500 Kč“ */
export function kcRange(min: number, max: number): string {
  return min === max ? kc(min) : `${num(min)} – ${num(max)}${NBSP}Kč`;
}

/** nahradí nezlomitelné mezery běžnými (pro e-mail) */
export function plain(s: string): string {
  return s.split(NBSP).join(' ');
}

function num(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

// ---------------------------------------------------------------------------
// Objednávka – volby a pravidla kombinací
// ---------------------------------------------------------------------------

export type OptionId =
  | 'myti'
  | 'int'
  | 'vv'
  | 'tep'
  | 'imp'
  | 'ozon'
  | 'okna'
  | 'zimni'
  | 'jedno'
  | 'kz'
  | 'kd'
  | 'poukaz';

export interface OrderOption {
  id: OptionId;
  label: string;
  min: number;
  max: number;
  priceLabel: string;
  /** zvýrazněná poznámka za názvem (např. „doporučujeme“) */
  note?: string;
  /** zaškrtnutí této volby odškrtne uvedené volby */
  excl?: OptionId[];
  /** volba je nedostupná, pokud je zaškrtnutá některá z uvedených */
  blockedBy?: OptionId[];
  blockedNote?: string;
  /** doplněk – jen s balíčkem Interiér nebo Venek i vnitřek */
  needsPackage?: boolean;
  /** cena dle domluvy (dárkový poukaz) */
  ask?: boolean;
  /** se zaškrtnutou volbou `with` se z této volby stává upgrade */
  upgrade?: { with: OptionId; label: string; price: number; note: string };
}

export interface OrderGroup {
  title: string;
  options: OrderOption[];
}

export const orderGroups: OrderGroup[] = [
  {
    title: 'Mytí a interiér',
    options: [
      {
        id: 'myti',
        label: 'Detailní mytí',
        min: price.myti,
        max: price.myti,
        priceLabel: kc(price.myti),
        blockedBy: ['zimni'],
        blockedNote: 'už je ve vybraném balíčku',
        upgrade: {
          with: 'vv',
          label: 'Detailní mytí místo základního',
          price: price.mytiUpgrade,
          note: 'v balíčku je základní mytí',
        },
      },
      {
        id: 'int',
        label: 'Interiér',
        min: price.interier,
        max: price.interier,
        priceLabel: kc(price.interier),
        excl: ['vv'],
      },
      {
        id: 'vv',
        label: 'Venek i vnitřek',
        min: price.venekVnitrek,
        max: price.venekVnitrek,
        priceLabel: kc(price.venekVnitrek),
        note: 'doporučujeme',
        excl: ['int'],
        blockedBy: ['zimni'],
        blockedNote: 'nelze se zimním balíčkem',
      },
    ],
  },
  {
    title: 'Doplňky k balíčku Interiér nebo Venek i vnitřek',
    options: [
      {
        id: 'tep',
        label: 'Tepování',
        min: price.tepovaniMin,
        max: price.tepovaniMax,
        priceLabel: `od${NBSP}${kc(price.tepovaniMin)}`,
        needsPackage: true,
      },
      {
        id: 'imp',
        label: 'Impregnace interiéru',
        min: price.impregnaceMin,
        max: price.impregnaceMax,
        priceLabel: `od${NBSP}${kc(price.impregnaceMin)}`,
        needsPackage: true,
      },
      {
        id: 'ozon',
        label: 'Dezinfekce ozonem',
        min: 0,
        max: 0,
        priceLabel: 'zdarma',
        needsPackage: true,
      },
    ],
  },
  {
    title: 'Okna',
    options: [
      {
        id: 'okna',
        label: 'Keramická ochrana oken KMKZ Window Coat',
        min: price.okna,
        max: price.okna,
        priceLabel: kc(price.okna),
        note: 'záruka 12 měsíců',
      },
    ],
  },
  {
    title: 'Péče o lak',
    options: [
      {
        id: 'zimni',
        label: 'Zimní balíček',
        min: price.zimni,
        max: price.zimni,
        priceLabel: kc(price.zimni),
        note: 'akce',
      },
      {
        id: 'jedno',
        label: 'Jednokrokové leštění',
        min: price.jednokrokove,
        max: price.jednokrokove,
        priceLabel: kc(price.jednokrokove),
        blockedBy: ['zimni'],
        blockedNote: 'nelze se zimním balíčkem',
      },
      {
        id: 'kz',
        label: 'Keramická ochrana laku – základní',
        min: price.keramikaZakladni,
        max: price.keramikaZakladni,
        priceLabel: kc(price.keramikaZakladni),
        excl: ['kd'],
        blockedBy: ['zimni'],
        blockedNote: 'nelze se zimním balíčkem',
      },
      {
        id: 'kd',
        label: 'Keramická ochrana laku – dlouhodobá',
        min: price.keramikaDlouhodoba,
        max: price.keramikaDlouhodoba,
        priceLabel: kc(price.keramikaDlouhodoba),
        excl: ['kz'],
        blockedBy: ['zimni'],
        blockedNote: 'nelze se zimním balíčkem',
      },
    ],
  },
  {
    title: 'Dárek',
    options: [
      {
        id: 'poukaz',
        label: 'Dárkový poukaz',
        min: 0,
        max: 0,
        priceLabel: `dle${NBSP}domluvy`,
        note: 'částku domluvíme',
        ask: true,
      },
    ],
  },
];

export const orderOptions: OrderOption[] = orderGroups.flatMap((g) => g.options);
const byId = new Map(orderOptions.map((o) => [o.id, o]));

export function isOptionId(v: string): v is OptionId {
  return byId.has(v as OptionId);
}

export interface OptionState {
  disabled: boolean;
  label: string;
  priceLabel: string;
  note: string;
  min: number;
  max: number;
}

const hasPackage = (sel: ReadonlySet<OptionId>) => sel.has('int') || sel.has('vv');

function blocked(opt: OrderOption, sel: ReadonlySet<OptionId>) {
  return !!opt.blockedBy?.some((id) => sel.has(id));
}

export function optionState(opt: OrderOption, sel: ReadonlySet<OptionId>): OptionState {
  const isBlocked = blocked(opt, sel);
  const missingPackage = !!opt.needsPackage && !hasPackage(sel);
  const up = opt.upgrade && sel.has(opt.upgrade.with) ? opt.upgrade : null;

  let note = opt.note ?? '';
  if (isBlocked) note = opt.blockedNote ?? 'už je ve vybraném balíčku';
  else if (up) note = up.note;

  return {
    disabled: isBlocked || missingPackage,
    label: up ? up.label : opt.label,
    priceLabel: up ? `+${NBSP}${kc(up.price)}` : opt.priceLabel,
    note,
    min: up ? up.price : opt.min,
    max: up ? up.price : opt.max,
  };
}

/** Odstraní z výběru volby, které už nejsou dostupné (opakuje, dokud se výběr mění). */
export function normalize(sel: ReadonlySet<OptionId>): Set<OptionId> {
  const next = new Set(sel);
  let changed = true;
  while (changed) {
    changed = false;
    for (const id of next) {
      if (optionState(byId.get(id)!, next).disabled) {
        next.delete(id);
        changed = true;
      }
    }
  }
  return next;
}

/** Zaškrtne/odškrtne volbu a uplatní pravidla kombinací. */
export function toggle(sel: ReadonlySet<OptionId>, id: OptionId, checked: boolean): Set<OptionId> {
  const next = new Set(sel);
  if (checked) {
    if (optionState(byId.get(id)!, next).disabled) return normalize(next);
    next.add(id);
    for (const ex of byId.get(id)!.excl ?? []) next.delete(ex);
  } else {
    next.delete(id);
  }
  return normalize(next);
}

export interface OrderSummary {
  any: boolean;
  text: string;
  /** řádky pro e-mail: „Název (cena)“ */
  lines: string[];
}

export function summarize(sel: ReadonlySet<OptionId>): OrderSummary {
  let min = 0;
  let max = 0;
  let ask = false;
  const lines: string[] = [];

  for (const opt of orderOptions) {
    if (!sel.has(opt.id)) continue;
    const st = optionState(opt, sel);
    min += st.min;
    max += st.max;
    if (opt.ask) ask = true;
    lines.push(`${st.label} (${st.priceLabel})`.split(NBSP).join(' '));
  }

  if (!lines.length) return { any: false, text: 'Vyberte služby výše', lines };

  let text: string;
  if (ask && max === 0) text = 'Cena dle domluvy';
  else text = kcRange(min, max) + (ask ? ' + poukaz' : '');

  return { any: true, text, lines };
}
