import Link from "next/link";
import { Container } from "@/components/layout/Container";
import type { HomeContent } from "@/content/site";

/** L'histoire du fondateur : d'où vient le cabinet, sans portrait. */
export function ParentCompany({ content }: { content: HomeContent["story"] }) {
  return (
    <section
      id="histoire"
      aria-labelledby="histoire-titre"
      className="border-t border-line bg-surface py-14 lg:py-20"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[42fr_58fr] lg:gap-14">
          <h2 id="histoire-titre" className="text-h2 text-ink">
            {content.titleLines.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h2>
          <div>
            <div className="flex max-w-[60ch] flex-col gap-4 text-body text-ink-soft">
              {content.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link
              href={content.cta.href}
              className="mt-4 inline-block py-2 text-body font-medium text-signal-600 underline underline-offset-4"
            >
              {content.cta.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
