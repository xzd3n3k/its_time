<script lang="ts">
  import { onMount, tick } from 'svelte';
  import Seo from '$lib/components/Seo.svelte';
  import FormStatus from '$lib/components/FormStatus.svelte';
  import { emailService, isEmail, isPhone } from '$lib/services/emailService';
  import { createOrder } from '$lib/order';
  import { phoneLocal, plain } from '$lib/format';

  let { data } = $props();
  const site = $derived(data.site);
  const order = $derived(createOrder(data.catalog));

  const empty = () => ({ jmeno: '', email: '', telefon: '', vozidlo: '', poznamka: '', web: '' });

  let form = $state(empty());
  let selected: Set<string> = $state(new Set());
  let touched = $state(false);
  let sending = $state(false);
  let status: 'ok' | 'chyba' | null = $state(null);

  const summary = $derived(order.summarize(selected));

  const errors = $derived({
    jmeno: form.jmeno.trim() ? '' : 'Vyplňte prosím jméno.',
    email: !form.email.trim() ? 'Vyplňte prosím e-mail.' : isEmail(form.email) ? '' : 'Zkontrolujte prosím e-mail.',
    telefon: !form.telefon.trim()
      ? 'Vyplňte prosím telefon.'
      : isPhone(form.telefon)
        ? ''
        : 'Zkontrolujte prosím telefon, například 727 964 649.',
    sluzby: summary.any ? '' : 'Vyberte prosím alespoň jednu službu.',
  });
  const valid = $derived(Object.values(errors).every((e) => !e));

  // Předvýběr služby z odkazu, např. /objednavka?sluzba=okna (z ceníku a úvodní stránky)
  onMount(() => {
    const ids = new URLSearchParams(window.location.search).getAll('sluzba');
    let next = new Set<string>();
    for (const id of ids) if (order.has(id)) next = order.toggle(next, id, true);
    if (next.size) selected = next;
  });

  function onToggle(id: string, e: Event) {
    selected = order.toggle(selected, id, (e.currentTarget as HTMLInputElement).checked);
  }

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    touched = true;
    if (!valid) {
      const formEl = e.currentTarget as HTMLFormElement;
      await tick();
      const first = formEl.querySelector<HTMLElement>('[aria-invalid="true"]');
      if (first) first.focus();
      else formEl.querySelector('fieldset')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      return;
    }
    if (form.web) {
      status = 'ok';
      return;
    }

    sending = true;
    status = null;
    const message = [
      'Objednávka z webu itstime.cz',
      '',
      `Vozidlo: ${form.vozidlo.trim() || '(neuvedeno)'}`,
      '',
      'Vybrané služby:',
      ...summary.lines.map((l) => `- ${l}`),
      '',
      `Orientační cena z webu: ${plain(summary.text)}`,
      '',
      'Poznámka:',
      form.poznamka.trim() || '(bez poznámky)',
    ].join('\n');

    try {
      await emailService.sendEmail({
        name: form.jmeno.trim(),
        email: form.email.trim(),
        phone: form.telefon.trim(),
        message,
      });
      status = 'ok';
      form = empty();
      selected = new Set();
      touched = false;
    } catch (err) {
      console.error(err);
      status = 'chyba';
    } finally {
      sending = false;
    }
  }
</script>

<Seo
  title="Objednávka služby – It's Time"
  description="Objednávka služby It's Time: vyberte služby a vozidlo, termín i cenu s vámi potvrdíme předem."
/>

<div class="page">
  <div class="narrow stack" style="gap: 40px">
    <header class="page-head">
      <h1 style="font-size: 44px">Objednávka služby</h1>
      <div class="bar"></div>
      <p style="max-width: 34em">Vyplňte údaje a vyberte služby. Termín i cenu s vámi potvrdíme předem.</p>
    </header>

    <div class="phone-alt">
      <span>Raději si to domluvíte po telefonu?</span>
      <a href="tel:{site.phone}" class="btn btn-blue nowrap" style="--fs: 21px">Zavolat: {phoneLocal(site.phone)}</a>
    </div>

    <form class="card form" onsubmit={submit} novalidate>
      <FormStatus
        {site}
        {status}
        okText="Děkujeme, objednávku jsme přijali. Ozveme se vám co nejdříve a potvrdíme termín i cenu."
      />

      <div class="stack" style="gap: 18px">
        <h2>1. Vaše údaje</h2>
        <div class="field">
          <label for="o-jmeno">Jméno</label>
          <input id="o-jmeno" class="input" type="text" autocomplete="name" required bind:value={form.jmeno}
            aria-invalid={touched && !!errors.jmeno} aria-describedby="o-jmeno-err" />
          {#if touched && errors.jmeno}<span id="o-jmeno-err" class="err">{errors.jmeno}</span>{/if}
        </div>
        <div class="field">
          <label for="o-email">E-mail</label>
          <input id="o-email" class="input" type="email" autocomplete="email" inputmode="email" required bind:value={form.email}
            aria-invalid={touched && !!errors.email} aria-describedby="o-email-err" />
          {#if touched && errors.email}<span id="o-email-err" class="err">{errors.email}</span>{/if}
        </div>
        <div class="field">
          <label for="o-mobil">Telefon</label>
          <input id="o-mobil" class="input" type="tel" autocomplete="tel" inputmode="tel" required bind:value={form.telefon}
            aria-invalid={touched && !!errors.telefon} aria-describedby="o-mobil-hint o-mobil-err" />
          <span id="o-mobil-hint" class="hint">Můžete zadat s mezerami i bez nich, například 727 964 649.</span>
          {#if touched && errors.telefon}<span id="o-mobil-err" class="err">{errors.telefon}</span>{/if}
        </div>
      </div>

      <div class="divider"></div>

      <fieldset aria-describedby="o-sluzby-err">
        <legend>2. Vyberte služby</legend>
        {#each order.groups as group (group.id)}
          <div class="group-title">{group.title}</div>
          {#each group.options as opt (opt.id)}
            {@const st = order.state(opt, selected)}
            {@const checked = selected.has(opt.id)}
            <label class="opt" class:checked class:disabled={st.disabled}>
              <input type="checkbox" {checked} disabled={st.disabled} onchange={(e) => onToggle(opt.id, e)} />
              <span class="opt-name">
                {st.label}{#if st.note}<em class="note">{st.note}</em>{/if}
              </span>
              <span class="opt-price">{st.priceLabel}</span>
            </label>
          {/each}
        {/each}
        {#if touched && errors.sluzby}<span id="o-sluzby-err" class="err" style="margin-top: 8px">{errors.sluzby}</span>{/if}
      </fieldset>

      <div class="divider"></div>

      <div class="stack" style="gap: 18px">
        <h2>3. Vaše vozidlo</h2>
        <div class="field">
          <label for="o-auto">Značka a model</label>
          <input id="o-auto" class="input" type="text" bind:value={form.vozidlo} aria-describedby="o-auto-hint" />
          <span id="o-auto-hint" class="hint">Například Ford Mondeo. U SUV a MPV může být cena vyšší, příplatek sdělíme předem.</span>
        </div>
        <div class="field">
          <label for="o-pozn">Poznámka (nepovinné)</label>
          <textarea id="o-pozn" class="input" rows="4" bind:value={form.poznamka} style="min-height: 110px"></textarea>
        </div>
      </div>

      <div class="total">
        <div class="total-label">Orientační cena vašeho výběru</div>
        <div class="total-value" aria-live="polite">{summary.text}</div>
        <div class="total-note">
          Přesnou cenu vám potvrdíme předem. U SUV a MPV a u vozů s nadměrným znečištěním může být cena navýšena o příplatek.
        </div>
      </div>

      <div class="honeypot" aria-hidden="true">
        <label>Nevyplňovat<input type="text" tabindex="-1" autocomplete="off" bind:value={form.web} /></label>
      </div>

      <button type="submit" class="btn btn-blue" style="--h: 62px; --fs: 22px" disabled={sending}>
        {sending ? 'Odesílám…' : 'Odeslat objednávku'}
      </button>
    </form>
  </div>
</div>

<style>
  .narrow { max-width: 760px; margin: 0 auto; }

  .phone-alt { background: var(--surface); border: 2px solid var(--gold); border-radius: 6px; padding: 20px 28px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px; }
  .phone-alt span { font-size: 20px; }

  .form { padding: 32px; display: flex; flex-direction: column; gap: 24px; }
  .form h2 { margin: 0; font-size: 26px; line-height: 1.3; }
  .divider { height: 1px; background: var(--line); }

  fieldset { margin: 0; padding: 0; border: 0; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  legend { padding: 0; margin-bottom: 8px; font-family: var(--serif); font-size: 26px; line-height: 1.3; font-weight: 700; }
  .group-title { font-weight: 700; color: var(--muted); margin-top: 12px; }

  .opt {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 52px;
    padding: 6px 14px;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: var(--surface);
    cursor: pointer;
    transition: background-color .15s, border-color .15s, opacity .15s;
  }
  .opt:hover { border-color: var(--accent); }
  .opt.checked { background: var(--bg); border-color: var(--accent); }
  .opt.disabled { opacity: .55; cursor: not-allowed; }
  .opt.disabled:hover { border-color: var(--line); }
  .opt input { width: 26px; height: 26px; margin: 0; flex: 0 0 auto; accent-color: var(--blue); cursor: inherit; }
  .opt input:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
  .opt-name { flex: 1 1 0; min-width: 0; overflow-wrap: normal; }
  .note { font-style: normal; color: var(--red-text); font-weight: 700; margin-left: .3em; }
  .opt-price { white-space: nowrap; font-weight: 700; color: var(--accent); }

  .total { background: var(--sand); border: 2px solid var(--gold); border-radius: 6px; padding: 20px 24px; }
  .total-label { font-weight: 700; color: var(--muted); }
  .total-value { font-family: var(--serif); font-size: 34px; line-height: 1.2; font-weight: 700; color: var(--accent); margin: 4px 0 8px; }
  .total-note { color: var(--muted); font-size: 17px; }

  @media (max-width: 520px) {
    .page-head h1 { font-size: 31px !important; }
    .phone-alt { padding: 18px; }
    .phone-alt span { font-size: 19px; }
    .phone-alt .btn { width: 100%; }
    .form { padding: 22px 16px; }
    .form h2, legend { font-size: 24px; }
    .opt { display: grid; grid-template-columns: 26px 1fr; column-gap: 12px; row-gap: 0; padding: 10px 12px; align-items: start; }
    .opt input { grid-row: 1 / span 2; margin-top: 1px; }
    .opt-name { line-height: 1.4; }
    .opt-price { grid-column: 2; font-size: 17px; }
    .total { padding: 18px; }
    .total-value { font-size: 28px; }
  }
</style>
