import Link from "next/link";
import { gate, profiles } from "@/content/profiles";
import { cn } from "@/lib/utils";

/** Rayons des cercles, dans un repère de 200 unités centré sur la couture. */
const RINGS = [14, 26, 38, 50, 62, 74, 86, 98];

/**
 * Page d'entrée : une question, deux carrés. Les cercles partent de la
 * couture entre les deux carrés et se poursuivent de l'un à l'autre, comme
 * le faisceau d'un phare : une seule vigie, deux horizons.
 */
export default function GatePage() {
  return (
    <section
      aria-labelledby="profil-titre"
      className="flex flex-col items-center px-4 pb-16 pt-8 text-center sm:px-6 lg:pb-20 lg:pt-10"
    >
      <h1 id="profil-titre" className="text-h1 text-ink">
        {gate.title}
      </h1>
      <p className="mt-4 max-w-[56ch] text-body text-ink-soft">{gate.intro}</p>

      {/* Toujours côte à côte, même sur téléphone. Sur grand écran, la largeur
          suit la hauteur disponible pour que tout tienne sans défiler. Les
          contenus s'adaptent à la taille du carré (@container), pas à celle
          de l'écran. */}
      <ul className="mt-9 grid w-full grid-cols-2 gap-2 sm:gap-3 md:max-w-[clamp(660px,calc((100svh-400px)*2),960px)]">
        {profiles.map((profile, index) => (
          <li key={profile.id} className="@container">
            <Link
              href={profile.href}
              className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl bg-brand p-4 text-left transition-colors duration-300 hover:bg-brand-600 sm:p-6 lg:p-9"
            >
              {/* Le dégradé efface les cercles avant qu'ils n'atteignent le texte. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_14%,transparent_40%)]"
              >
                <svg
                  viewBox="-100 -100 200 200"
                  focusable="false"
                  className={cn(
                    "absolute top-[22%] size-[200%] -translate-x-1/2 -translate-y-1/2 fill-none stroke-sky",
                    // Centre des cercles : au milieu de l'intervalle.
                    index === 0
                      ? "left-[calc(100%+4px)] sm:left-[calc(100%+6px)]"
                      : "left-[-4px] sm:left-[-6px]",
                  )}
                >
                  {RINGS.map((radius, ring) => (
                    <circle
                      key={radius}
                      r={radius}
                      strokeWidth={0.5}
                      opacity={0.7 - ring * 0.07}
                    />
                  ))}
                </svg>
              </span>

              <span className="relative font-display text-[clamp(1.0625rem,9.4cqw,2.375rem)] font-bold leading-[1.12] tracking-[-0.02em] text-balance text-white">
                {profile.title}
              </span>
              <span className="relative mt-2 hidden max-w-[34ch] text-small text-balance text-white/90 @min-[250px]:block @min-[320px]:mt-3 @min-[320px]:text-body">
                {profile.description}
              </span>
              <span className="relative mt-3 text-small font-medium text-white underline decoration-sky decoration-2 underline-offset-[6px] @min-[320px]:mt-5">
                {gate.linkLabel}
                <span className="hidden @min-[250px]:inline">
                  {" "}
                  {gate.linkLabelEnd}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
