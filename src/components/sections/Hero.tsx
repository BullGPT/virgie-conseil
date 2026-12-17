import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import type { HomeContent } from "@/content/site";

/** Haut de page : la promesse et le bouton, sur fond blanc. */
export function Hero({ content }: { content: HomeContent["hero"] }) {
  return (
    <section
      id="accueil"
      aria-labelledby="hero-titre"
      className="bg-surface pb-14 pt-12 lg:pb-24 lg:pt-24"
    >
      <Container>
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="text-small font-medium text-signal-600">
            {content.eyebrow}
          </p>
          <h1 id="hero-titre" className="mt-3 text-h1 text-ink">
            {/* Une phrase par ligne. L'espace garde le texte lisible une fois
                copié ou lu à voix haute. */}
            {content.title.split(/(?<=\.) /).map((sentence) => (
              <span key={sentence} className="block">
                {sentence}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[54ch] text-body text-balance text-ink-soft">
            {content.body}
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href={content.primaryCta.href} size="lg">
              {content.primaryCta.label}
            </Button>
            <Button href={content.secondaryCta.href} variant="outline" size="lg">
              {content.secondaryCta.label}
            </Button>
          </div>
          <p className="mt-5 max-w-[54ch] text-small text-balance text-ink-soft">
            {content.note}
          </p>
        </div>
      </Container>
    </section>
  );
}
