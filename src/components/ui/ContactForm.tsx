"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ChevronDown, CircleCheck } from "lucide-react";
import { Button } from "./Button";
import { formLabels, forms, type FormField } from "@/content/forms";
import type { ProfileId } from "@/content/profiles";
import { brand } from "@/content/site";
import {
  emptyValues,
  hasErrors,
  mailtoFallback,
  validate,
  type ContactErrorCode,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "failed";

const errorLabel: Record<ContactErrorCode, string> = {
  required: formLabels.errorRequired,
  email: formLabels.errorEmail,
  tooLong: formLabels.errorTooLong,
  option: formLabels.errorOption,
};

/**
 * Formulaire court, propre à chaque profil. Les questions viennent de
 * content/forms.ts ; l'envoi passe par /api/contact.
 */
export function ContactForm({ profile }: { profile: ProfileId }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactValues>(() =>
    emptyValues(profile),
  );
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  /** Champ piège : rempli par les robots, jamais par un humain. */
  const [website, setWebsite] = useState("");

  const update = (name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validate(profile, values);
    setErrors(found);
    if (hasErrors(found)) {
      // Amène directement à la première question à corriger.
      const first = forms[profile].fields.find(({ name }) => found[name]);
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${first?.name}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, values, website }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("sent");
    } catch (error) {
      console.error("[contact] envoi impossible :", error);
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex flex-col items-center py-10 text-center"
      >
        <CircleCheck
          className="size-12 text-signal"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <p className="mt-5 font-display text-h3 text-ink">
          {formLabels.successTitle}
        </p>
        <p className="mt-2 text-body text-ink-soft">{formLabels.success}</p>
      </div>
    );
  }

  if (status === "failed") {
    const link =
      "font-medium text-signal-600 underline underline-offset-4 break-words";
    return (
      <div
        role="status"
        className="flex flex-col items-center py-6 text-center"
      >
        <p className="font-display text-h3 text-ink">
          {formLabels.fallbackTitle}
        </p>
        <p className="mt-2 max-w-[40ch] text-body text-ink-soft">
          {formLabels.fallback}
        </p>
        <a
          href={mailtoFallback(profile, values, brand.email)}
          className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-full bg-signal px-8 text-body font-medium text-white transition-colors hover:bg-signal-600 sm:w-auto"
        >
          {formLabels.fallbackAction}
        </a>
        <p className="mt-6 text-small text-ink-soft">
          {formLabels.fallbackDirect}
          <br />
          <a href={`mailto:${brand.email}`} className={link}>
            {brand.email}
          </a>
          <br />
          <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className={link}>
            {brand.phone}
          </a>
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 cursor-pointer py-2 text-small text-ink-soft underline underline-offset-4"
        >
          {formLabels.fallbackBack}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      data-formulaire={profile}
      className="relative grid gap-5 sm:grid-cols-2"
    >
      {forms[profile].fields.map((field) => (
        <Question
          key={field.name}
          id={`${id}-${field.name}`}
          field={field}
          value={values[field.name] ?? ""}
          error={errors[field.name]}
          onChange={(value) => update(field.name, value)}
        />
      ))}

      {/* Piège à robots : hors écran et hors tabulation, jamais lu à voix haute. */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor={`${id}-website`}>Ne pas remplir</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="sm:col-span-2">
        <p role="alert" className="text-small text-red-700 not-empty:mb-4">
          {hasErrors(errors) ? formLabels.errorSummary : null}
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={status === "sending"}
          className="w-full"
        >
          {status === "sending" ? formLabels.sending : formLabels.submit}
        </Button>
        <p className="mt-4 text-center text-legal text-ink-soft">
          {formLabels.consent}
        </p>
      </div>
    </form>
  );
}

function Question({
  id,
  field,
  value,
  error,
  onChange,
}: {
  id: string;
  field: FormField;
  value: string;
  error?: ContactErrorCode;
  onChange: (value: string) => void;
}) {
  const hintId = field.hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  const shared = {
    id,
    name: field.name,
    value,
    "aria-required": field.required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby":
      [hintId, errorId].filter(Boolean).join(" ") || undefined,
    /* Texte à 17px : sous 16px, l'iPhone zoome sur la page à la saisie. */
    className: cn(
      "mt-2 w-full scroll-mt-36 rounded-xl border bg-surface px-4 text-body text-ink transition-colors",
      "placeholder:text-ink-soft/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
      error ? "border-red-600" : "border-[#8593ab] hover:border-signal",
    ),
  };

  return (
    <div
      className={cn(
        (field.wide || field.kind === "textarea") && "sm:col-span-2",
      )}
    >
      <label htmlFor={id} className="block text-small font-medium text-ink">
        {field.label}
        {!field.required && (
          <span className="font-normal text-ink-soft">
            {" "}
            {formLabels.optionalSuffix}
          </span>
        )}
      </label>

      {field.kind === "select" ? (
        <div className="relative">
          <select
            {...shared}
            onChange={(event) => onChange(event.target.value)}
            className={cn(
              shared.className,
              "h-13 cursor-pointer appearance-none truncate pr-11",
              value === "" && "text-ink-soft",
            )}
          >
            <option value="" disabled>
              {formLabels.selectPlaceholder}
            </option>
            {field.options?.map((option) => (
              <option key={option} value={option} className="text-ink">
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute bottom-4 right-4 size-5 text-ink-soft"
            aria-hidden="true"
          />
        </div>
      ) : field.kind === "textarea" ? (
        <textarea
          {...shared}
          rows={3}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={cn(shared.className, "resize-y py-3")}
        />
      ) : (
        <input
          {...shared}
          type={field.kind}
          maxLength={field.maxLength}
          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={cn(shared.className, "h-13")}
        />
      )}

      {field.hint && (
        <p id={hintId} className="mt-1.5 text-small text-ink-soft">
          {field.hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-small text-red-700">
          {errorLabel[error]}
        </p>
      )}
    </div>
  );
}
