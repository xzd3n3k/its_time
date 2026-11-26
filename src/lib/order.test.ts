import { describe, expect, it } from 'vitest';
import { catalogFromJson } from '$lib/content';
import { createOrder } from '$lib/order';
import { plain } from '$lib/format';

const order = createOrder(catalogFromJson());
const pick = (...ids: string[]) => ids.reduce((sel, id) => order.toggle(sel, id, true), new Set<string>());
const text = (sel: Set<string>) => plain(order.summarize(sel).text);
const svc = (id: string) => order.groups.flatMap((g) => g.options).find((s) => s.id === id)!;
const st = (sel: Set<string>, id: string) => order.state(svc(id), sel);

describe('objednávka', () => {
  it('prázdný výběr', () => expect(text(new Set())).toBe('Vyberte služby výše'));

  it('detailní mytí s Venek i vnitřek je upgrade za +999 Kč', () => {
    expect(text(pick('myti'))).toBe('1 999 Kč');
    expect(text(pick('vv', 'myti'))).toBe('4 498 Kč');
    expect(text(pick('myti', 'vv'))).toBe('4 498 Kč');
    expect(st(pick('vv'), 'myti').label).toBe('Detailní mytí místo základního');
  });

  it('Interiér a Venek i vnitřek se vylučují', () => {
    expect([...pick('int', 'vv')]).toEqual(['vv']);
    expect([...pick('vv', 'int')]).toEqual(['int']);
  });

  it('doplňky jen s balíčkem', () => {
    expect(st(new Set(), 'tep').disabled).toBe(true);
    expect([...pick('tep')]).toEqual([]);
    expect(text(pick('int', 'tep', 'imp', 'ozon'))).toBe('5 999 – 6 999 Kč');
    expect([...order.toggle(pick('int', 'tep'), 'int', false)]).toEqual([]);
  });

  it('zimní balíček blokuje mytí, Venek i vnitřek a další péči o lak', () => {
    expect([...pick('vv', 'tep', 'myti', 'zimni')]).toEqual(['zimni']);
    expect([...pick('int', 'tep', 'zimni')].sort()).toEqual(['int', 'tep', 'zimni']);
    expect([...pick('jedno', 'zimni')]).toEqual(['zimni']);
    expect([...pick('zimni', 'kz')]).toEqual(['zimni']);
    expect(st(pick('zimni'), 'vv').note).toBe('nelze se zimním balíčkem');
  });

  it('keramika základní a dlouhodobá se vylučují', () => expect([...pick('kz', 'kd')]).toEqual(['kd']));

  it('dárkový poukaz', () => {
    expect(text(pick('poukaz'))).toBe('Cena dle domluvy');
    expect(text(pick('okna', 'poukaz'))).toBe('2 999 Kč + poukaz');
  });

  it('řádky do e-mailu', () =>
    expect(order.summarize(pick('vv', 'myti')).lines).toEqual([
      'Detailní mytí místo základního (+ 999 Kč)',
      'Venek i vnitřek (3 499 Kč)',
    ]));

  it('řádky v pořadí formuláře napříč kategoriemi', () =>
    expect(order.summarize(pick('poukaz', 'kd', 'okna', 'int', 'ozon')).lines.map((l) => l.split(' (')[0])).toEqual([
      'Interiér',
      'Dezinfekce ozonem',
      'Keramická ochrana oken KMKZ Window Coat',
      'Keramická ochrana laku – dlouhodobá',
      'Dárkový poukaz',
    ]));

  it('neznámé id ignoruje', () => expect([...pick('neexistuje', 'okna')]).toEqual(['okna']));

  it('skupiny objednávky podle kategorií', () =>
    expect(order.groups.map((g) => g.title)).toEqual([
      'Mytí a interiér',
      'Doplňky k balíčku Interiér nebo Venek i vnitřek',
      'Okna',
      'Péče o lak',
      'Dárek',
    ]));
});
