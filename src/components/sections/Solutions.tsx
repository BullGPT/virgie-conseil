import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import type { HomeContent } from "@/content/site";

/**
 * Domaines d'intervention. Sur téléphone, une ligne par domaine, icône à
 * gauche : le texte garde une largeur confortable.
 */
export function Solutions({ content }: { content: HomeContent["solutions"] }) {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-titre"
      className="bg-surface py-14 lg:py-20"
    >
      <Container>
        <h2 id="solutions-titre" className="text-h2 text-ink">
          {content.title}
        </h2>

        <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {content.cards.map((card) => (
            <li key={card.title} className="flex gap-4 lg:flex-col">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                <Icon name={card.icon} className="size-6" />
              </span>
              <div>
                <h3 className="text-h3 text-ink">{card.title}</h3>
                <p className="mt-1 text-body text-ink-soft">
                  {card.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
