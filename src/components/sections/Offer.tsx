import Link from "next/link";
import { Container } from "@/components/layout/Container";
import type { HomeContent } from "@/content/site";

/** Les trois temps d'une mission, dans l'ordre où le client les vit. */
export function Offer({ content }: { content: HomeContent["steps"] }) {
  return (
    <section
      id="demarche"
      aria-labelledby="demarche-titre"
      className="bg-mist py-14 lg:py-20"
    >
      <Container>
        <h2 id="demarche-titre" className="text-h2 text-ink">
          {content.title}
        </h2>

        <ol className="mt-8 grid gap-7 lg:mt-10 lg:grid-cols-3 lg:gap-10">
          {content.items.map((step, index) => (
            <li key={step.title} className="flex gap-4 lg:flex-col">
              <span
                aria-hidden="true"
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-surface font-display text-h3 text-signal-600"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-h3 text-ink">{step.title}</h3>
                <p className="mt-1 max-w-[44ch] text-body text-ink-soft">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <Link
          href={content.link.href}
          className="mt-8 inline-block py-2 text-body font-medium text-signal-600 underline underline-offset-4"
        >
          {content.link.label}
        </Link>
      </Container>
    </section>
  );
}
