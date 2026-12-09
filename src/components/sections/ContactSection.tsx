import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { getBeachPreset } from '../../data/backgrounds';
import { contactInfo } from '../../data/contact';
import { profile } from '../../data/profile';
import { useClipboard } from '../../hooks/useClipboard';
import { cn } from '../../utils/cn';
import { SocialBrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

type FormStatus =
  | 'idle'
  | 'submitting'
  | 'success'
  | 'error'
  | 'unconfigured-fallback';

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
  honeypot: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ContactSectionProps {
  formspreeId?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE_LENGTH = 10;

function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Nama wajib diisi (minimal 2 karakter).';
  }

  if (!values.email.trim()) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Format alamat email tidak valid.';
  }

  if (values.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Pesan wajib diisi (minimal ${MIN_MESSAGE_LENGTH} karakter).`;
  }

  return errors;
}

function buildMailtoHref(
  targetEmail: string,
  values: Pick<ContactFormValues, 'name' | 'email' | 'message'>,
): string {
  const subject = encodeURIComponent(
    `Kolaborasi / Proyek dari ${values.name.trim() || 'Pengunjung Portofolio'}`,
  );
  const body = encodeURIComponent(
    `Halo ${profile.name},\n\n${values.message.trim()}\n\n—\nDari: ${values.name.trim()} (${values.email.trim()})`,
  );
  return `mailto:${targetEmail}?subject=${subject}&body=${body}`;
}

export function ContactSection({ formspreeId }: ContactSectionProps = {}) {
  const { copied, copy } = useClipboard();
  const { locale } = usePortfolioUI();
  const isEn = locale === 'en';
  const aerialWallpaper = getBeachPreset('aerial');
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const resolvedFormspreeId = (
    formspreeId ??
    import.meta.env.VITE_FORMSPREE_ID ??
    ''
  ).trim();

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'honeypot' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error' || status === 'unconfigured-fallback') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (values.honeypot.trim().length > 0) {
      setStatus('success');
      return;
    }

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      } else if (validationErrors.email) {
        emailInputRef.current?.focus();
      } else if (validationErrors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }

    setErrors({});

    if (!resolvedFormspreeId) {
      setStatus('unconfigured-fallback');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(
        `https://formspree.io/f/${resolvedFormspreeId}`,
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim(),
          }),
        },
      );

      if (!response.ok) {
        throw new Error(`Permintaan gagal dengan status ${response.status}`);
      }

      setStatus('success');
      setValues({ name: '', email: '', message: '', honeypot: '' });
    } catch {
      setStatus('error');
      setErrorMessage(
        'Gagal mengirim pesan ke server Formspree. Silakan coba lagi atau kirim langsung melalui email.',
      );
    }
  };

  const mailtoDraftHref = buildMailtoHref(contactInfo.email, values);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-blueprint-grid relative overflow-hidden scroll-mt-20 py-20 text-white lg:py-28"
    >
      {/* Beach Wallpaper #3 (Aerial Turquoise Coast) — Closing Page Chapter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src={aerialWallpaper.imageUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{ background: aerialWallpaper.showcaseOverlayStyle }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 xl:px-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 font-mono text-xs tracking-wider uppercase">
            <span className="rounded-full bg-lime px-2.5 py-1 font-extrabold text-blueprint-ink tabular-nums">
              05
            </span>
            <span className="font-bold text-lime">
              {isEn ? 'Contact & Collaboration' : 'Kontak & Kolaborasi'}
            </span>
          </div>
          <h2
            id="contact-heading"
            className="mt-4 font-display text-[clamp(1.85rem,4.3vw,3.1rem)] leading-tight font-extrabold tracking-[-0.03em] text-white"
          >
            {isEn
              ? 'Have a Project or Internship Opening?'
              : 'Tertarik Ngobrol atau Ada Proyek Web?'}
          </h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-white/85 sm:text-base">
            {isEn
              ? 'Feel free to drop a message below or reach out straight via email and social media for internship opportunities or website projects.'
              : 'Silakan kirim pesan lewat form di bawah atau langsung sapa saya lewat email dan sosial media untuk urusan magang maupun pembuatan website.'}
          </p>
        </div>

        {/* Form Left (7 cols) + Sticky Blueprint Direct Contact Right (5 cols) */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-7 sm:mt-12 sm:gap-8 lg:grid-cols-12">
          {/* Right on desktop (`lg:order-2`), Direct Contact Blueprint Card */}
          <div className="lg:order-2 lg:col-span-5">
            <div className="bg-blueprint-grid flex h-full flex-col justify-between rounded-3xl border border-blueprint p-6 text-white shadow-xl sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3 py-1 font-mono text-xs font-bold tracking-wider text-lime uppercase">
                  {isEn ? 'DIRECT CONTACT' : 'KONTAK LANGSUNG'}
                </span>

                <p className="mt-4 font-display text-lg font-extrabold tracking-tight break-all text-white sm:text-xl md:text-2xl">
                  {contactInfo.email}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {isEn
                    ? `Usually replies within 24 hours (${profile.location}).`
                    : `Biasa membalas dalam 24 jam (${profile.location}).`}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      void copy(contactInfo.email);
                    }}
                    aria-label={`Salin email ${contactInfo.email} ke clipboard`}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-blueprint-ink/15 bg-lime px-4 py-2.5 font-mono text-xs font-bold text-blueprint-ink shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    {copied ? (
                      <>
                        <Check aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>{isEn ? 'Email Copied' : 'Email Tersalin'}</span>
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>{isEn ? 'Copy Email' : 'Salin Email'}</span>
                      </>
                    )}
                  </button>
                  <span className="sr-only" aria-live="polite">
                    {copied ? 'Alamat email berhasil disalin ke clipboard' : ''}
                  </span>

                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-blueprint-ink/45 px-4 py-2.5 font-mono text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:border-lime hover:text-lime"
                  >
                    <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>{isEn ? 'Open Mail App' : 'Aplikasi Email'}</span>
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="font-mono text-xs font-bold tracking-[0.16em] text-lime uppercase">
                  {isEn ? 'SOCIAL CHANNELS' : 'SOSIAL MEDIA'}
                </p>
                <ul className="mt-4 space-y-2">
                  {contactInfo.socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-2xl border border-white/15 bg-blueprint-ink/35 px-4 py-2.5 text-sm backdrop-blur-xs transition-all hover:border-lime hover:bg-blueprint-ink/55"
                      >
                        <span className="inline-flex items-center gap-2.5 font-semibold text-white group-hover:text-lime">
                          <SocialBrandLogo
                            label={social.label}
                            logoUrl={social.logoUrl}
                            className="h-5 w-5 rounded-md bg-white p-0.5"
                          />
                          <span>{social.label}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/75 group-hover:text-lime">
                          <span>{social.handle}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Left on desktop (`lg:order-1`): Clean Bento Formspree Card */}
          <div className="lg:order-1 lg:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-8 lg:p-10">
              {status === 'success' ? (
                <div role="status" aria-live="polite" className="py-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-blueprint-ink shadow-sm">
                    <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ink">
                    Pesan Berhasil Terkirim
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-muted">
                    Terima kasih telah menghubungi. Saya akan segera meninjau
                    pesan Anda dan membalas melalui alamat email yang dicantumkan.
                  </p>
                  <div className="mt-8">
                    <Button
                      variant="secondary"
                      onClick={() => setStatus('idle')}
                    >
                      <span>Kirim Pesan Lain</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden Anti-Spam Honeypot Field */}
                  <div aria-hidden="true" className="sr-only">
                    <label htmlFor="contact-website-hp">
                      Jangan isi kolom ini
                    </label>
                    <input
                      id="contact-website-hp"
                      name="_gotcha"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.honeypot}
                      onChange={(e) =>
                        handleFieldChange('honeypot', e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-semibold tracking-wider text-ink uppercase"
                    >
                      {isEn ? 'Full Name' : 'Nama Lengkap'}{' '}
                      <span className="text-blueprint">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) =>
                        handleFieldChange('name', e.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      placeholder={
                        isEn ? 'e.g. Budi Santoso' : 'Mis. Budi Santoso'
                      }
                      className={cn(
                        'mt-2 w-full rounded-2xl border bg-surface-elevated/55 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus-visible:border-blueprint focus-visible:bg-surface focus-visible:ring-4 focus-visible:ring-blueprint/15 focus-visible:outline-none',
                        errors.name ? 'border-error' : 'border-border',
                      )}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-2 font-mono text-xs font-medium text-error"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-semibold tracking-wider text-ink uppercase"
                    >
                      {isEn ? 'Email Address' : 'Alamat Email'}{' '}
                      <span className="text-blueprint">*</span>
                    </label>
                    <input
                      ref={emailInputRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      placeholder={
                        isEn ? 'name@company.com' : 'nama@perusahaan.com'
                      }
                      className={cn(
                        'mt-2 w-full rounded-2xl border bg-surface-elevated/55 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus-visible:border-blueprint focus-visible:bg-surface focus-visible:ring-4 focus-visible:ring-blueprint/15 focus-visible:outline-none',
                        errors.email ? 'border-error' : 'border-border',
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-2 font-mono text-xs font-medium text-error"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs font-semibold tracking-wider text-ink uppercase"
                    >
                      {isEn
                        ? 'Message / Project Details'
                        : 'Pesan / Kebutuhan Proyek'}{' '}
                      <span className="text-blueprint">*</span>
                    </label>
                    <textarea
                      ref={messageInputRef}
                      id="contact-message"
                      name="message"
                      rows={6}
                      required
                      value={values.message}
                      onChange={(e) =>
                        handleFieldChange('message', e.target.value)
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder={
                        isEn
                          ? 'Briefly share the internship role, website project, or question you would like to discuss...'
                          : 'Tulis singkat soal info magang, kebutuhan website, atau hal yang ingin didiskusikan...'
                      }
                      className={cn(
                        'mt-2 w-full resize-y rounded-2xl border bg-surface-elevated/55 px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-muted/70 focus-visible:border-blueprint focus-visible:bg-surface focus-visible:ring-4 focus-visible:ring-blueprint/15 focus-visible:outline-none',
                        errors.message ? 'border-error' : 'border-border',
                      )}
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-2 font-mono text-xs font-medium text-error"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {status === 'error' ? (
                    <div
                      role="alert"
                      className="rounded-2xl border border-error/40 bg-error/5 p-4 text-sm"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-error"
                        />
                        <div>
                          <p className="font-semibold text-error">
                            {errorMessage}
                          </p>
                          <a
                            href={mailtoDraftHref}
                            className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blueprint underline underline-offset-4 hover:text-blueprint-deep"
                          >
                            <span>Kirim draf pesan via mailto</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {status === 'unconfigured-fallback' ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="rounded-2xl border border-blueprint/30 bg-accent-soft p-4 text-sm"
                    >
                      <p className="font-bold text-ink">
                        Input valid — Mode Pratinjau Tanpa Endpoint Formspree
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        Variabel{' '}
                        <code className="font-mono font-semibold text-blueprint">
                          VITE_FORMSPREE_ID
                        </code>{' '}
                        belum diisi pada <code className="font-mono">.env</code>.
                        Anda tetap dapat mengirim pesan yang sudah diisi langsung
                        melalui aplikasi email:
                      </p>
                      <div className="mt-3">
                        <a
                          href={mailtoDraftHref}
                          className="inline-flex items-center gap-2 rounded-full bg-blueprint px-4 py-2 font-mono text-xs font-bold text-white shadow-xs transition-colors hover:bg-blueprint-deep"
                        >
                          <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Buka Aplikasi Email dengan Draf Ini</span>
                        </a>
                      </div>
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="font-mono text-xs text-muted">
                      {isEn
                        ? '* Required · Protected by anti-spam filter'
                        : '* Wajib diisi · Dilindungi filter anti-spam'}
                    </p>

                    <Button
                      type="submit"
                      variant="primary"
                      disabled={status === 'submitting'}
                      className="disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2
                            aria-hidden="true"
                            className="h-4 w-4 animate-spin"
                          />
                          <span>Mengirim Pesan...</span>
                        </>
                      ) : (
                        <>
                          <span>{isEn ? 'Send Message' : 'Kirim Pesan'}</span>
                          <Send aria-hidden="true" className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
