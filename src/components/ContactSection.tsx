import { type FormEvent, useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<{
    name: string;
    mailtoHref: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const subject = `Portfolio Inquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n—\nFrom: ${values.name.trim()}\nEmail: ${values.email.trim()}`;
    const mailtoHref = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedDraft({
      name: values.name.trim(),
      mailtoHref,
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-slate-50/70 dark:bg-[#0c0d14]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Direct contact channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-cyan-800 dark:text-cyan-400">
              06. Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50"
            >
              Let&apos;s build something together
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
              I&apos;m currently open to software engineering intern, junior full-stack developer, and AI engineer intern opportunities. Feel free to reach out directly via email or GitHub.
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 dark:border-[#1e2130]">
              {/* Direct Email */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-[#222534] dark:bg-[#11121a]">
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="inline-flex min-w-0 items-center gap-3 text-sm font-medium text-slate-900 transition-colors hover:text-cyan-800 dark:text-slate-100 dark:hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-800 dark:text-cyan-400" aria-hidden="true" />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PORTFOLIO_DATA.profile.email}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-700 hover:text-cyan-800 whitespace-nowrap shrink-0 cursor-pointer dark:border-[#2a2e42] dark:text-slate-300 dark:hover:border-cyan-400/70 dark:hover:text-cyan-300"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-cyan-800 dark:text-cyan-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={PORTFOLIO_DATA.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-900 transition-colors hover:border-cyan-700/60 hover:text-cyan-800 dark:border-[#222534] dark:bg-[#11121a] dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
              >
                <span className="inline-flex items-center gap-3">
                  <Github className="h-4 w-4 shrink-0 text-cyan-800 dark:text-cyan-400" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {PORTFOLIO_DATA.profile.githubHandle}
                </span>
              </a>

              {/* LinkedIn renders only when a real URL is configured in portfolioData.ts */}
              {PORTFOLIO_DATA.profile.linkedinUrl && (
                <a
                  href={PORTFOLIO_DATA.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-900 transition-colors hover:border-cyan-700/60 hover:text-cyan-800 dark:border-[#222534] dark:bg-[#11121a] dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                >
                  <span className="inline-flex items-center gap-3">
                    <Linkedin className="h-4 w-4 shrink-0 text-cyan-800 dark:text-cyan-400" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Connect
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Right column: Client-side validated inquiry form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-[#222534] dark:bg-[#11121a]">
              {submittedDraft ? (
                <div role="status" aria-live="polite" className="space-y-4 py-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-700/30 bg-cyan-50 text-cyan-800 dark:border-cyan-400/35 dark:bg-cyan-400/10 dark:text-cyan-400">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                    Inquiry ready, {submittedDraft.name}
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Because this portfolio is a static site with no backend server, your message has been validated and formatted into a ready-to-send email draft for{' '}
                    <span className="font-mono text-slate-800 dark:text-slate-200">
                      {PORTFOLIO_DATA.profile.email}
                    </span>
                    .
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedDraft.mailtoHref}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-800 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-cyan-700 whitespace-nowrap shrink-0 dark:bg-cyan-400 dark:text-[#081217] dark:hover:bg-cyan-300"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedDraft(null)}
                      className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-[#2a2e42] dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-slate-100"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-slate-950 dark:text-slate-50">
                      Send a message
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Static inquiry form — validates your message and prepares an email draft directly to my inbox.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-cyan-700 focus:outline-none dark:border-[#2a2e42] dark:bg-[#0d0e16] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-cyan-700 focus:outline-none dark:border-[#2a2e42] dark:bg-[#0d0e16] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tell me about the role, project, or question..."
                      className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-cyan-700 focus:outline-none dark:border-[#2a2e42] dark:bg-[#0d0e16] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-cyan-700 whitespace-nowrap shrink-0 cursor-pointer dark:bg-cyan-400 dark:text-[#081217] dark:hover:bg-cyan-300"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
