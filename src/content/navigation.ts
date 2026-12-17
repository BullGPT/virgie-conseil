export type NavLink = {
  label: string;
  /**
   * Page, ou ancre vers une section d'une page de profil (`/tpe-pme#offre`).
   */
  href: string;
};

/**
 * Navigation principale, calée sur le profil du visiteur : les ancres mènent
 * aux sections de sa page. Sans profil connu (arrivée directe sur une page
 * commune), « Accueil » ramène à la question d'entrée.
 */
export const navFor = (base: string | undefined): NavLink[] =>
  base === undefined
    ? [
        { label: "Accueil", href: "/" },
        { label: "À propos", href: "/a-propos" },
        { label: "Notre démarche", href: "/notre-demarche" },
      ]
    : [
        { label: "Accueil", href: `${base}#accueil` },
        { label: "À propos", href: "/a-propos" },
        { label: "Notre démarche", href: `${base}#demarche` },
        { label: "FAQ", href: `${base}#besoins` },
      ];

/** CTA du header : pilule bleue pleine, toujours à droite. */
export const headerCta = {
  label: "Nous contacter",
  /** La page À propos porte elle aussi l'encart de contact. */
  hrefFor: (base: string | undefined) => `${base ?? "/a-propos"}#contact`,
};

/** Unique bouton du pied de page. */
export const legalCta = {
  label: "Mentions légales",
  href: "/mentions-legales",
};
