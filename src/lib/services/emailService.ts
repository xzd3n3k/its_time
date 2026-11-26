export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const API_URL = 'https://hypextream.pythonanywhere.com/send-email';
const TIMEOUT_MS = 20000;

export const emailService = {
  async sendEmail(form: ContactForm): Promise<unknown> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error((data && (data as { detail?: string }).detail) || `HTTP ${response.status}`);
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  },
};

/** Volné ověření e-mailu (stejně jako prohlížeč u type="email", jen s doménou s tečkou). */
export function isEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

/** Telefon: povolí mezery, +, závorky a pomlčky; vyžaduje 9–15 číslic. */
export function isPhone(v: string): boolean {
  if (/[^\d\s+()-]/.test(v)) return false;
  const digits = v.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}
