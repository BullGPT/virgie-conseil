/* ==========================================================================
   PROFILS DE VISITEURS
   Le site s'ouvre sur une question, « Qui êtes-vous ? », puis propose une
   page par profil. Ajouter un profil = une entrée ici, un fichier de contenu
   et une route.
   ========================================================================== */

export type ProfileId = "tpe-pme" | "liberaux-sante";

export type Profile = {
  id: ProfileId;
  /** Page du profil, sans slash final. */
  href: string;
  /** Libellé du carré sur la page d'entrée. */
  title: string;
  /** Libellé court, dans le bandeau en haut des pages. */
  shortTitle: string;
  description: string;
};

export const profiles: Profile[] = [
  {
    id: "tpe-pme",
    href: "/tpe-pme",
    title: "TPE / PME",
    shortTitle: "TPE / PME",
    description: "Vous entreprenez. Nous veillons.",
  },
  {
    id: "liberaux-sante",
    href: "/liberaux-sante",
    title: "Professionnel libéral de santé",
    shortTitle: "Libéraux de santé",
    description: "Vous soignez. Nous veillons sur vos chiffres.",
  },
];

export const gate = {
  title: "Qui êtes-vous ?",
  intro:
    "Vigie est votre directeur financier, à temps partagé. Choisissez votre profil pour découvrir l'accompagnement qui vous correspond.",
  linkLabel: "Découvrir",
  /** Suite du libellé, masquée dans les petits carrés. */
  linkLabelEnd: "l'accompagnement",
  switchLabel: "Choisir votre profil",
};

/** Profil auquel appartient une route, ou `undefined` pour une page commune. */
export const profileFromPath = (pathname: string): Profile | undefined =>
  profiles.find((profile) => profile.href === pathname);
