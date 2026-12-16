import Link from "next/link";
import { gate, profiles, type ProfileId } from "@/content/profiles";
import { cn } from "@/lib/utils";

/**
 * Bandeau de tête : passe d'un profil à l'autre, comme l'entrée
 * « particuliers / entreprises » d'une banque. Il défile avec la page, seule
 * la navbar reste collée.
 */
export function ProfileBar({
  activeId,
  isCurrent,
}: {
  activeId?: ProfileId;
  /** Vrai sur la page même du profil, faux sur une page commune. */
  isCurrent: boolean;
}) {
  return (
    <nav aria-label={gate.switchLabel} className="bg-brand">
      <ul className="mx-auto flex max-w-5xl justify-center gap-8 px-6 sm:gap-10">
        {profiles.map((profile) => {
          const active = profile.id === activeId;
          return (
            <li key={profile.id}>
              <Link
                href={profile.href}
                aria-current={active && isCurrent ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center border-b-2 text-small font-medium transition-colors",
                  "focus-visible:outline-sky",
                  active
                    ? "border-sky text-white"
                    : "border-transparent text-white/80 hover:text-white",
                )}
              >
                {profile.shortTitle}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
