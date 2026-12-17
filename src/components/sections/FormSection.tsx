import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/ui/ContactForm";
import { formLabels, forms } from "@/content/forms";
import type { ProfileId } from "@/content/profiles";
import { brand } from "@/content/site";

/** Bas de page : le formulaire du profil, et le contact direct en second. */
export function FormSection({ profile }: { profile: ProfileId }) {
  const form = forms[profile];

  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className="bg-surface py-14 lg:py-20"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[38fr_62fr] lg:gap-14">
          <div>
            <h2 id="contact-titre" className="text-h2 text-ink">
              {form.title}
            </h2>
            <p className="mt-4 max-w-[44ch] text-body text-ink-soft">
              {form.intro}
            </p>
          </div>

          <div className="rounded-3xl bg-signal-050 p-5 sm:p-8 lg:row-span-2 lg:p-10">
            <ContactForm profile={profile} />
          </div>

          <DirectContact className="lg:self-end" />
        </div>
      </Container>
    </section>
  );
}

export function DirectContact({ className }: { className?: string }) {
  const link =
    "inline-block py-1 font-medium text-signal-600 underline underline-offset-4";

  return (
    <div className={className}>
      <p className="text-body font-medium text-ink">{formLabels.direct}</p>
      <p className="mt-1 text-body">
        <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className={link}>
          {brand.phone}
        </a>
        <br />
        <a href={`mailto:${brand.email}`} className={link}>
          {brand.email}
        </a>
      </p>
    </div>
  );
}
