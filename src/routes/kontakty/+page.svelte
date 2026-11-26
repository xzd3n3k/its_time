<script lang="ts">
  import { tick } from 'svelte';
  import Seo from '$lib/components/Seo.svelte';
  import FormStatus from '$lib/components/FormStatus.svelte';
  import { phoneIntl } from '$lib/format';
  import { emailService, isEmail, isPhone } from '$lib/services/emailService';

  let { data } = $props();
  const site = $derived(data.site);

  let form = $state({ jmeno: '', email: '', telefon: '', zprava: '', web: '' });
  let touched = $state(false);
  let sending = $state(false);
  let status: 'ok' | 'chyba' | null = $state(null);

  const errors = $derived({
    jmeno: form.jmeno.trim() ? '' : 'Vyplňte prosím jméno.',
    email: !form.email.trim() ? 'Vyplňte prosím e-mail.' : isEmail(form.email) ? '' : 'Zkontrolujte prosím e-mail.',
    telefon: !form.telefon.trim() || isPhone(form.telefon) ? '' : 'Zkontrolujte prosím telefon.',
    zprava: form.zprava.trim() ? '' : 'Napište nám prosím, s čím můžeme pomoci.',
  });
  const valid = $derived(Object.values(errors).every((e) => !e));

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    touched = true;
    if (!valid) {
      const formEl = e.currentTarget as HTMLFormElement;
      await tick();
      formEl.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    // past na roboty – tváříme se, že je odesláno
    if (form.web) {
      status = 'ok';
      return;
    }

    sending = true;
    status = null;
    try {
      await emailService.sendEmail({
        name: form.jmeno.trim(),
        email: form.email.trim(),
        phone: form.telefon.trim(),
        message: `Zpráva z webu itstime.cz (Kontakty)\n\n${form.zprava.trim()}`,
      });
      status = 'ok';
      form = { jmeno: '', email: '', telefon: '', zprava: '', web: '' };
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
  title="Kontakty – It's Time"
  description="Kontakt na It's Time: Zámecká 33/57, Brno-Chrlice, tel. 727 964 649, e-mail itstime.brno@gmail.com."
/>

<div class="page">
  <div class="container stack" style="gap: 48px">
    <header class="page-head">
      <h1>Domluvte si svůj termín</h1>
      <div class="bar"></div>
      <p>Připraveni dopřát svému vozidlu péči, kterou si zaslouží? Kontaktujte nás ještě dnes.</p>
    </header>

    <div class="cols">
      <form class="card form" onsubmit={submit} novalidate>
        <div>
          <h2>Napište nám</h2>
          <p class="muted">Vyplňte formulář a my se vám ozveme, jakmile to bude možné.</p>
        </div>

        <FormStatus {site} {status} okText="Děkujeme, zprávu jsme přijali. Ozveme se vám co nejdříve." />

        <div class="field">
          <label for="k-jmeno">Jméno</label>
          <input id="k-jmeno" class="input" type="text" autocomplete="name" required bind:value={form.jmeno}
            aria-invalid={touched && !!errors.jmeno} aria-describedby="k-jmeno-err" />
          {#if touched && errors.jmeno}<span id="k-jmeno-err" class="err">{errors.jmeno}</span>{/if}
        </div>
        <div class="field">
          <label for="k-email">E-mail</label>
          <input id="k-email" class="input" type="email" autocomplete="email" inputmode="email" required bind:value={form.email}
            aria-invalid={touched && !!errors.email} aria-describedby="k-email-err" />
          {#if touched && errors.email}<span id="k-email-err" class="err">{errors.email}</span>{/if}
        </div>
        <div class="field">
          <label for="k-mobil">Telefon <span class="optional">(nepovinné)</span></label>
          <input id="k-mobil" class="input" type="tel" autocomplete="tel" inputmode="tel" bind:value={form.telefon}
            aria-invalid={touched && !!errors.telefon} aria-describedby="k-mobil-err" />
          {#if touched && errors.telefon}<span id="k-mobil-err" class="err">{errors.telefon}</span>{/if}
        </div>
        <div class="field">
          <label for="k-zprava">Napište něco o svém vozidle a potřebných službách</label>
          <textarea id="k-zprava" class="input" rows="5" required bind:value={form.zprava} style="min-height: 140px"
            aria-invalid={touched && !!errors.zprava} aria-describedby="k-zprava-err"></textarea>
          {#if touched && errors.zprava}<span id="k-zprava-err" class="err">{errors.zprava}</span>{/if}
        </div>

        <div class="honeypot" aria-hidden="true">
          <label>Nevyplňovat<input type="text" tabindex="-1" autocomplete="off" bind:value={form.web} /></label>
        </div>

        <button type="submit" class="btn btn-blue" style="--h: 58px; --fs: 20px" disabled={sending}>
          {sending ? 'Odesílám…' : 'Odeslat zprávu'}
        </button>
      </form>

      <div class="info">
        <div class="card box">
          <div class="label">Telefon</div>
          <a href="tel:{site.phone}" class="big-phone">{phoneIntl(site.phone)}</a>
        </div>
        <div class="card box">
          <div class="label">E-mail</div>
          <a href="mailto:{site.email}" class="big-link">{site.email}</a>
        </div>
        <div class="card box">
          <div class="label">Adresa dílny</div>
          <a href={site.mapUrl} target="_blank" rel="noopener" class="address">{site.address}</a>
        </div>
        <div class="card box">
          <div class="label" style="margin-bottom: 8px">Otevírací doba</div>
          {#each site.hours as h (h.id)}
            <div class="hours"><span>{h.days}</span><strong>{h.time}</strong></div>
          {/each}
        </div>
        <div class="muted" style="padding: 0 4px">IČO {site.ico}</div>
      </div>
    </div>
  </div>
</div>

<style>
  .cols { display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start; }
  .form { flex: 1 1 460px; min-width: 0; padding: 32px; display: flex; flex-direction: column; gap: 18px; }
  .form h2 { margin: 0 0 8px; font-size: 28px; line-height: 1.3; }
  .form p { margin: 0; }
  .optional { font-weight: 400; color: var(--muted); }

  .info { flex: 1 1 380px; min-width: 0; display: flex; flex-direction: column; gap: 20px; }
  .box { padding: 24px 28px; }
  .label { font-weight: 700; color: var(--muted); }
  .big-phone { display: inline-block; font-family: var(--serif); font-size: 30px; line-height: 1.3; font-weight: 700; color: var(--accent); text-decoration: none; white-space: nowrap; }
  .big-link { font-size: 22px; font-weight: 600; color: var(--accent); }
  .address { font-size: 22px; font-weight: 600; color: var(--navy); text-decoration: none; }
  .address:hover { text-decoration: underline; }
  .hours { display: flex; justify-content: space-between; gap: 12px; padding: 6px 0; border-bottom: 1px dotted var(--dots); white-space: nowrap; }
  .hours:last-child { border-bottom: 0; }

  @media (max-width: 520px) {
    .form { padding: 22px 16px; }
    .form h2 { font-size: 26px; }
    .box { padding: 20px 18px; }
    .big-phone { font-size: 26px; }
    .big-link, .address { font-size: 19px; }
  }
</style>
