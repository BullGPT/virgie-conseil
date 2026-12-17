import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { profiles } from "@/content/profiles";
import { contactSection } from "@/content/site";
import { DirectContact } from "./FormSection";

/**
 * Contact des pages communes : le visiteur choisit son profil, puis arrive
 * sur le formulaire qui lui correspond.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className="bg-signal-050 py-14 lg:py-20"
    >
      <Container className="flex flex-col items-center text-center">
        <h2 id="contact-titre" className="text-h2 text-ink">
          {contactSection.title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-body text-ink-soft">
          {contactSection.subtitle}
        </p>
        <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          {profiles.map((profile) => (
            <div key={profile.id}>
              <Button
                href={`${profile.href}#contact`}
                size="lg"
                className="w-full"
              >
                {profile.shortTitle}
              </Button>
            </div>
          ))}
        </div>
        <DirectContact className="mt-8" />
      </Container>
    </section>
  );
}
