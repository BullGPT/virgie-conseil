/* ==========================================================================
   Demande de contact — validation et rendu de l'e-mail.
   Ce module est partagé par le formulaire (client) et la route d'API
   (serveur) : la même validation s'applique des deux côtés, celle du
   serveur faisant foi. Les questions vivent dans content/forms.ts.
   ========================================================================== */

import { forms, type FormField } from "@/content/forms";
import { profiles, type ProfileId } from "@/content/profiles";

/** Réponses du visiteur, indexées par le nom de la question. */
export type ContactValues = Record<string, string>;

/** Codes d'erreur ; les libellés affichés vivent dans content/forms.ts. */
export type ContactErrorCode = "required" | "email" | "tooLong" | "option";

export type ContactErrors = Record<string, ContactErrorCode>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isProfileId = (value: unknown): value is ProfileId =>
  profiles.some((profile) => profile.id === value);

export const emptyValues = (profile: ProfileId): ContactValues =>
  Object.fromEntries(forms[profile].fields.map((field) => [field.name, ""]));

/** Ne garde que les réponses attendues, sous forme de texte nettoyé. */
export function normalize(profile: ProfileId, input: unknown): ContactValues {
  const source = (input ?? {}) as Record<string, unknown>;
  return Object.fromEntries(
    forms[profile].fields.map(({ name }) => {
      const value = source[name];
      return [name, typeof value === "string" ? value.trim() : ""];
    }),
  );
}

function check(field: FormField, value: string): ContactErrorCode | undefined {
  if (value.trim() === "") return field.required ? "required" : undefined;
  if (value.length > field.maxLength) return "tooLong";
  if (field.kind === "email" && !EMAIL_PATTERN.test(value.trim()))
    return "email";
  if (field.options && !field.options.includes(value)) return "option";
  return undefined;
}

/** Rend un objet vide si tout est valide. */
export function validate(
  profile: ProfileId,
  values: ContactValues,
): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of forms[profile].fields) {
    const code = check(field, values[field.name] ?? "");
    if (code) errors[field.name] = code;
  }
  return errors;
}

export const hasErrors = (errors: ContactErrors) =>
  Object.keys(errors).length > 0;

/**
 * Lien `mailto:` prérempli avec les réponses, utilisé quand l'envoi
 * automatique échoue. Le texte libre est écourté : au-delà d'environ 2 000
 * caractères, certaines messageries refusent d'ouvrir le lien.
 */
export function mailtoFallback(
  profile: ProfileId,
  values: ContactValues,
  to: string,
): string {
  const label = profiles.find(({ id }) => id === profile)?.shortTitle ?? profile;
  const body = [
    "Bonjour,",
    "",
    ...forms[profile].fields
      .filter((field) => values[field.name])
      .map((field) => `${field.label} : ${values[field.name].slice(0, 900)}`),
  ].join("\r\n");
  const subject = `Demande ${label} : ${values.fullName ?? ""}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/* -------------------------------------------------------------------------- */
/* Rendu de l'e-mail                                                          */
/* -------------------------------------------------------------------------- */

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const formatDateTime = (date: Date) =>
  new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Europe/Paris",
  }).format(date);

/**
 * Compose l'e-mail reçu par le cabinet : une ligne par question, dans
 * l'ordre du formulaire. Le profil et le nom sont dans l'objet, pour trier
 * d'un coup d'œil. Répondre à l'e-mail répond directement au demandeur.
 */
export function renderContactEmail(
  profile: ProfileId,
  values: ContactValues,
  submittedAt: Date,
): { subject: string; text: string; html: string } {
  const label =
    profiles.find(({ id }) => id === profile)?.shortTitle ?? profile;
  const name = (values.fullName ?? "").replace(/\s+/g, " ");
  const when = formatDateTime(submittedAt);
  const answers = forms[profile].fields.map((field) => ({
    label: field.label,
    value: values[field.name] || "Non renseigné",
  }));

  const subject = `Nouvelle demande ${label} : ${name}`;

  const text = [
    `Nouvelle demande ${label}`,
    when,
    "",
    ...answers.map((answer) => `${answer.label} : ${answer.value}`),
    "",
    `Répondre à cet e-mail écrit directement à ${values.email}.`,
  ].join("\n");

  const font = "-apple-system,Segoe UI,Roboto,sans-serif";
  const rows = answers
    .map(
      (answer) => `
      <tr><td style="padding:12px 20px;border-bottom:1px solid #e6e9f0;">
        <p style="margin:0;font:500 13px/1.5 ${font};color:#4a5a78;">${escapeHtml(answer.label)}</p>
        <p style="margin:2px 0 0;font:400 16px/1.6 ${font};color:#10254f;white-space:pre-wrap;">${escapeHtml(answer.value)}</p>
      </td></tr>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="fr">
<body style="margin:0;padding:24px;background:#f1f4f8;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;">
    <tr><td style="padding:20px;background:#1a62b3;">
      <p style="margin:0;font:600 18px/1.4 ${font};color:#ffffff;">Nouvelle demande ${escapeHtml(label)}</p>
      <p style="margin:4px 0 0;font:400 13px/1.5 ${font};color:#ffffff;">${escapeHtml(when)}</p>
    </td></tr>${rows}
    <tr><td style="padding:16px 20px;font:400 14px/1.6 ${font};color:#4a5a78;">Répondez simplement à cet e-mail pour lui écrire.</td></tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
