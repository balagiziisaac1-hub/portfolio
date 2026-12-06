"use client";

import { useActionState, useEffect, useRef } from "react";

import { sendContactMessage, type ContactField, type ContactState } from "@/app/actions/contact";
import { Icon } from "@/components/icons";

type FormLabels = {
  title: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
  submit: string;
  sending: string;
  privacy: string;
  errors: Record<ContactField, string>;
  status: {
    sent: string;
    invalid: string;
    rateLimited: string;
    failed: string;
    unconfigured: string;
    sendViaWhatsapp: string;
  };
};

const initialState: ContactState = { status: "idle" };

export function ContactForm({
  labels,
  locale,
  whatsappNumber,
}: {
  labels: FormLabels;
  locale: string;
  whatsappNumber: string;
}) {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const startTime = useRef(0);

  // Time-trap timestamp, set once the form is interactive (bots rarely run JS).
  // Re-applied after each submission because React resets the form afterwards.
  useEffect(() => {
    if (!startTime.current) startTime.current = Date.now();
    if (startedAtRef.current) startedAtRef.current.value = String(startTime.current);
  }, [state.submittedAt]);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus({ preventScroll: false });
  }, [state.submittedAt, state.status]);

  const v = state.values;
  const err = state.errors ?? {};
  const statusMessage = state.status === "idle" ? "" : labels.status[state.status];
  const fallbackHref =
    state.status === "unconfigured" || state.status === "failed"
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          [v?.subject, v?.message, "", `— ${v?.name ?? ""}${v?.email ? ` (${v.email})` : ""}`]
            .filter((line) => line !== undefined && line !== "")
            .join("\n"),
        )}`
      : null;

  return (
    <form
      id="contact-form"
      action={formAction}
      noValidate
      className="scroll-mt-24 rounded-md bg-white p-5 shadow-sm sm:p-8"
      aria-describedby="contact-privacy"
    >
      <h3 className="text-lg font-extrabold">{labels.title}</h3>
      <input type="hidden" name="locale" value={locale} />
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />

      {/* Honeypot: hidden from humans and assistive tech, often filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          {labels.honeypot}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field
          name="name"
          label={labels.name}
          autoComplete="name"
          defaultValue={v?.name}
          error={err.name ? labels.errors.name : undefined}
          required
        />
        <Field
          name="email"
          type="email"
          label={labels.email}
          autoComplete="email"
          inputMode="email"
          defaultValue={v?.email}
          error={err.email ? labels.errors.email : undefined}
          required
        />
        <div className="sm:col-span-2">
          <Field name="subject" label={labels.subject} defaultValue={v?.subject} />
        </div>
        <div className="sm:col-span-2">
          <Field
            name="message"
            label={labels.message}
            multiline
            defaultValue={v?.message}
            error={err.message ? labels.errors.message : undefined}
            required
          />
        </div>
      </div>

      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="outline-none empty:hidden"
      >
        {statusMessage && (
          <div
            className={`mt-5 flex gap-3 rounded-md p-4 text-sm leading-relaxed ${
              state.status === "sent" ? "bg-emerald-50 text-emerald-900" : "bg-brand-50 text-ink"
            }`}
          >
            <Icon name={state.status === "sent" ? "check" : "alert"} size={20} className="mt-0.5 shrink-0" />
            <div>
              <p>{statusMessage}</p>
              {fallbackHref && (
                <a
                  href={fallbackHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-xs font-bold tracking-[0.12em] text-white uppercase"
                >
                  <Icon name="whatsapp" size={18} className="text-whatsapp" />
                  {labels.status.sendViaWhatsapp}
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-privacy" className="text-xs text-muted">
          {labels.privacy}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-bold tracking-[0.14em] text-ink transition-colors hover:bg-brand-600 disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? labels.sending : labels.submit}
          {!pending && <Icon name="send" size={16} />}
        </button>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  multiline,
  error,
  defaultValue,
  required,
  autoComplete,
  inputMode,
}: {
  name: string;
  label: string;
  type?: string;
  multiline?: boolean;
  error?: string;
  defaultValue?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: "email" | "text";
}) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const common = {
    id,
    name,
    required,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: `w-full rounded-md border bg-paper-soft px-4 py-3 text-base outline-none transition focus:border-ink focus:bg-white focus:ring-2 focus:ring-brand ${
      error ? "border-red-700" : "border-ink/15"
    }`,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold tracking-[0.12em] uppercase">
        {label}
        {required && <span aria-hidden className="text-red-700"> *</span>}
      </label>
      {multiline ? (
        <textarea rows={5} maxLength={5000} {...common} />
      ) : (
        <input type={type} autoComplete={autoComplete} inputMode={inputMode} maxLength={200} {...common} />
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-semibold text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
