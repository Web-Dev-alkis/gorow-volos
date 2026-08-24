"use client";

import { useMemo, useState, type FormEvent } from "react";
import { contact, contactPage } from "@/data/content";

type Status = "idle" | "error" | "sent";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const [a, b] = useMemo(() => {
    const [x, y] = contactPage.captcha.question.split("+").map((n) => Number(n.trim()));
    return [x, y];
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Συμπλήρωσε τα υποχρεωτικά πεδία.");
      setStatus("error");
      return;
    }
    if (Number(captchaAnswer) !== a + b) {
      setError("Λάθος αποτέλεσμα στον έλεγχο ασφαλείας.");
      setStatus("error");
      return;
    }
    if (!consent) {
      setError("Χρειάζεται να αποδεχτείς την Πολιτική Απορρήτου.");
      setStatus("error");
      return;
    }

    const body = [`Όνομα: ${name}`, `Email: ${email}`, phone ? `Τηλέφωνο: ${phone}` : null, "", message]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      "Μήνυμα από τη φόρμα επικοινωνίας GoRow"
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5" aria-describedby={error ? "form-error" : undefined}>
      <h2 className="font-display text-xl uppercase tracking-tight text-ink">{contactPage.formTitle}</h2>

      <div>
        <label htmlFor="name" className="text-sm font-semibold text-ink">
          {contactPage.fields.name}: <span aria-hidden className="text-yellow-deep">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-base text-ink outline-none transition-colors focus:border-yellow-deep"
        />
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-semibold text-ink">
          {contactPage.fields.email}: <span aria-hidden className="text-yellow-deep">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-base text-ink outline-none transition-colors focus:border-yellow-deep"
        />
      </div>

      <div>
        <label htmlFor="phone" className="text-sm font-semibold text-ink">
          {contactPage.fields.phone}:
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-2 w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-base text-ink outline-none transition-colors focus:border-yellow-deep"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-ink">
          {contactPage.fields.message}: <span aria-hidden className="text-yellow-deep">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-2 w-full resize-y rounded-xl border border-line-strong bg-paper px-4 py-3 text-base text-ink outline-none transition-colors focus:border-yellow-deep"
        />
      </div>

      <div>
        <label htmlFor="captcha" className="text-sm font-semibold text-ink">
          {contactPage.captcha.label}: {contactPage.captcha.question} <span aria-hidden className="text-yellow-deep">*</span>
        </label>
        <input
          id="captcha"
          name="captcha"
          type="text"
          inputMode="numeric"
          required
          value={captchaAnswer}
          onChange={(e) => setCaptchaAnswer(e.target.value)}
          className="mt-2 w-32 rounded-xl border border-line-strong bg-paper px-4 py-3 text-base text-ink outline-none transition-colors focus:border-yellow-deep"
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-text-dim">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-line-strong text-yellow-deep focus-visible:outline-yellow"
        />
        {contactPage.privacyConsent}
      </label>

      {status === "error" && error && (
        <p id="form-error" role="alert" className="text-sm font-medium text-error">
          {error}
        </p>
      )}
      {status === "sent" && (
        <p role="status" className="text-sm font-medium text-success">
          Ανοίγει το email σου για να ολοκληρώσεις την αποστολή.
        </p>
      )}

      <button
        type="submit"
        className="mt-2 inline-flex w-fit items-center gap-3 rounded-full bg-yellow px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink shadow-[0_14px_30px_-14px_rgba(244,196,0,0.7)] transition-all duration-300 hover:bg-yellow-deep"
      >
        {contactPage.submitLabel}
      </button>
    </form>
  );
}
