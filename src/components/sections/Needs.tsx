import { Container } from "@/components/layout/Container";
import { Accordion } from "@/components/ui/Accordion";
import type { HomeContent } from "@/content/site";

/** Questions fréquentes, toutes repliées : on ouvre celle qu'on se pose. */
export function Needs({ content }: { content: HomeContent["needs"] }) {
  return (
    <section
      id="besoins"
      aria-labelledby="besoins-titre"
      className="bg-mist py-14 lg:py-20"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[32fr_68fr] lg:gap-14">
          <h2 id="besoins-titre" className="text-h2 text-ink">
            {content.title}
          </h2>
          <Accordion items={content.items} defaultOpen={null} />
        </div>
      </Container>
    </section>
  );
}
