import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { founder, type HomeContent } from "@/content/site";
import { cn } from "@/lib/utils";

/** Trait vertical entre deux étages du schéma. */
const Stem = ({ className }: { className?: string }) => (
  <span
    aria-hidden="true"
    className={cn("mx-auto block h-8 w-0.5 bg-brand lg:h-10", className)}
  />
);

/**
 * Organigramme : le client décide, Vigie coordonne, chaque professionnel
 * garde son métier. Sur grand écran les quatre branches sont dessinées ; sur
 * téléphone, les métiers tiennent en deux colonnes dans un même cadre.
 */
export function Network({ content }: { content: HomeContent["network"] }) {
  return (
    <section
      id="reseau"
      aria-labelledby="reseau-titre"
      className="bg-mist py-14 lg:py-20"
    >
      <Container>
        <h2 id="reseau-titre" className="text-center text-h2 text-ink">
          {content.title}
        </h2>

        <ol className="mt-9 lg:mt-12">
          <li>
            <div className="mx-auto w-fit rounded-2xl bg-surface px-8 py-4 text-center">
              <p className="font-display text-h3 text-ink">
                {content.client.title}
              </p>
              <p className="text-small text-ink-soft">{content.client.body}</p>
            </div>
            <Stem />
          </li>

          <li>
            <div className="mx-auto flex max-w-[460px] items-center gap-4 rounded-2xl bg-brand p-5 text-white">
              <Image
                src={founder.image.src}
                alt={founder.image.alt}
                width={founder.image.width}
                height={founder.image.height}
                sizes="72px"
                className="size-18 shrink-0 rounded-full bg-surface object-cover object-top"
              />
              <div>
                <p className="font-display text-h3">Vigie, {founder.name}</p>
                <p className="mt-0.5 text-small">{content.vigie}</p>
              </div>
            </div>
            <Stem />
          </li>

          <li>
            <ul
              className={cn(
                "relative grid grid-cols-2 gap-x-4 gap-y-7 rounded-2xl border-2 border-brand bg-surface px-4 py-6",
                "lg:grid-cols-4 lg:gap-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0",
                // Barre horizontale, du milieu de la 1re carte à celui de la 4e.
                "lg:before:absolute lg:before:left-[calc((100%-4.5rem)/8)] lg:before:right-[calc((100%-4.5rem)/8)] lg:before:top-0 lg:before:h-0.5 lg:before:bg-brand",
              )}
            >
              {content.partners.map((partner) => (
                <li key={partner.title} className="flex flex-col">
                  <Stem className="hidden lg:block" />
                  <div className="flex h-full flex-col items-center text-center lg:rounded-2xl lg:bg-surface lg:px-5 lg:py-6">
                    <span className="inline-flex size-12 items-center justify-center rounded-full bg-signal-050 text-brand">
                      <Icon name={partner.icon} className="size-6" />
                    </span>
                    <h3 className="mt-3 text-body font-bold leading-snug text-ink">
                      {partner.title}
                    </h3>
                    <p className="mt-1 text-small text-ink-soft">
                      {partner.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </li>
        </ol>
      </Container>
    </section>
  );
}
