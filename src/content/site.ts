/* ==========================================================================
   VIGIE — CONTENU DU SITE
   --------------------------------------------------------------------------
   TOUT le texte du site vit ici. Aucun texte en dur dans un composant JSX.
   Les textes proviennent du document « Cabinet Vigie — Contenus du site »
   (Maxime Ernst, septembre 2026).

   VIGILANCE RÉGLEMENTAIRE — le vocabulaire est contraint. Ne jamais écrire :
   conseil en investissement, placement, rendement, performance, gestion de
   patrimoine, optimisation fiscale, défiscalisation, ni laisser entendre que
   le cabinet tient une comptabilité ou rédige des actes juridiques.
   Écrire à la place : pilotage financier, aide à la décision, patrimoine
   professionnel, structuration de détention, analyse comparative.
   La phrase « Nous ne vendons aucun produit et ne percevons aucune
   commission d'un tiers » est délibérément répétée : la conserver partout.

   Ce qui reste marqué [TODO] n'est pas couvert par le document et attend
   une valeur du client.
   ========================================================================== */

export type Cta = {
  label: string;
  href: string;
};

export type ImageSlot = {
  /** Chemin sous /public. Remplacer le placeholder par le visuel définitif. */
  src: string;
  /** alt = "" si le visuel est purement décoratif. */
  alt: string;
  width: number;
  height: number;
};

/** Icônes de trait autorisées (lucide-react). Voir components/ui/Icon.tsx. */
export type IconName =
  | "shield-check"
  | "compass"
  | "handshake"
  | "line-chart"
  | "scale"
  | "users"
  | "landmark"
  | "file-text"
  | "wallet"
  | "hand-coins";

export type Post = {
  slug: string;
  title: string;
  /** Date ISO : YYYY-MM-DD. */
  date: string;
  excerpt: string;
  /** Corps de l'article, un élément par paragraphe. */
  body: string[];
  cover: ImageSlot;
};

/* -------------------------------------------------------------------------- */
/* Identité                                                                   */
/* -------------------------------------------------------------------------- */

export const brand = {
  name: "Vigie",
  /** Complète le nom dans le title : « Vigie — <tagline> ». */
  tagline: "Direction financière externalisée",
  description:
    "Vigie accompagne les dirigeants de TPE et PME et les professionnels libéraux de santé dans le pilotage financier de leur activité. Premier diagnostic gratuit.",
  /** URL canonique de production, sans slash final. */
  url: "https://www.cabinet-vigie.fr",
  email: "ernst.maxime@cabinet-vigie.fr",
  phone: "+33 6 08 64 79 20",
  address: {
    street: "12 bis rue de Bourbach le Bas",
    postalCode: "68290",
    city: "Lauw",
    country: "France",
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/maxime-ernst-vigie", icon: "linkedin" as const },
  ],
};

/* -------------------------------------------------------------------------- */
/* Pages de profil                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Contenu d'une page de profil. Pages volontairement courtes : elles se
 * lisent surtout sur téléphone. Le détail vit sur /notre-demarche et
 * /a-propos, les questions du formulaire dans content/forms.ts.
 */
export type HomeContent = {
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    /** Phrase d'indépendance, sous les boutons. */
    note: string;
    primaryCta: Cta;
    secondaryCta: Cta;
  };
  solutions: {
    title: string;
    cards: { title: string; description: string; icon: IconName }[];
  };
  steps: {
    title: string;
    items: { title: string; body: string }[];
    link: Cta;
  };
  /** L'histoire du fondateur, à la première personne. */
  story: { titleLines: string[]; body: string[]; cta: Cta };
  /** Schéma : le client, Vigie, puis les professionnels coordonnés. */
  network: {
    title: string;
    client: { title: string; body: string };
    vigie: string;
    partners: { title: string; body: string; icon: IconName }[];
  };
  needs: {
    title: string;
    items: { question: string; answer: string }[];
  };
};

/** Phrase délibérément répétée sur les deux pages. Ne pas la reformuler. */
export const independence =
  "Nous ne vendons aucun produit et ne percevons aucune commission d'un tiers.";

/** Le fondateur, tel qu'il apparaît en haut de chaque page de profil. */
export const founder = {
  name: "Maxime Ernst",
  role: "Fondateur de Vigie",
  image: {
    src: "/maxime-ernst-detoure.webp",
    alt: "Portrait de Maxime Ernst, fondateur du cabinet Vigie.",
    width: 900,
    height: 889,
  } satisfies ImageSlot,
};

/** Les trois temps d'une mission, communs aux deux profils. */
export const steps: HomeContent["steps"] = {
  title: "Comment ça se passe",
  items: [
    {
      title: "On fait le point",
      body: "Une heure d'échange, puis les documents que vous avez déjà. C'est gratuit et sans engagement.",
    },
    {
      title: "Vous recevez vos chiffres",
      body: "Une restitution claire sous trois semaines. Si nous ne trouvons rien d'utile, nous vous le disons.",
    },
    {
      title: "Vous choisissez la suite",
      body: "Un suivi à l'année, une mission ponctuelle, ou rien. Le prix est fixé par écrit avant de commencer.",
    },
  ],
  link: { label: "Nos principes de travail", href: "/notre-demarche" },
};

/** Réponse commune : elle parle de ce que le cabinet reçoit, et de qui. */
export const paidBy = {
  question: "Comment êtes-vous rémunérés ?",
  answer:
    "Uniquement par nos clients. Nous ne vendons aucun produit et aucun tiers ne nous verse de commission. Nos recommandations n'ont qu'un objectif : améliorer votre situation.",
};

/**
 * Les professionnels que Vigie coordonne. Des métiers, pas des noms : ne
 * citer une personne ou un cabinet qu'avec son accord écrit.
 */
export const networkPartners: HomeContent["network"]["partners"] = [
  {
    title: "Expert-comptable",
    body: "Tient vos comptes et vos déclarations.",
    icon: "line-chart",
  },
  {
    title: "Avocat fiscaliste",
    body: "Traite les questions fiscales et juridiques.",
    icon: "scale",
  },
  {
    title: "Notaire",
    body: "Établit les actes, pour vos locaux par exemple.",
    icon: "file-text",
  },
  {
    title: "Banque",
    body: "Étudie et finance vos projets.",
    icon: "landmark",
  },
];

/** Page des professionnels libéraux de santé. */
export const liberauxSante: HomeContent = {
  hero: {
    eyebrow: "Direction financière externalisée",
    /** Signature du cabinet. À ne pas modifier. */
    title: "Vous soignez. Nous veillons sur vos chiffres.",
    body: "Un directeur financier à temps partagé pour votre activité : trésorerie, charges, locaux, retraite. Le premier diagnostic est gratuit.",
    note: independence,
    primaryCta: { label: "Parler de ma situation", href: "/liberaux-sante#contact" },
    secondaryCta: { label: "Comment ça se passe", href: "/liberaux-sante#demarche" },
  },
  solutions: {
    title: "Ce que nous faisons pour vous",
    cards: [
      {
        title: "Trésorerie",
        description:
          "Un plan sur douze mois et des cotisations lissées. Fini les mauvaises surprises.",
        icon: "wallet",
      },
      {
        /* Le sujet fiscal reste celui des partenaires : ne pas le promettre. */
        title: "Rémunération et charges",
        description:
          "Vos options comparées, chiffres à l'appui, avec votre expert-comptable.",
        icon: "hand-coins",
      },
      {
        title: "Locaux professionnels",
        description:
          "Acheter ou louer votre cabinet : combien, comment, et à quel moment.",
        icon: "landmark",
      },
      {
        title: "Retraite",
        description:
          "Une estimation de vos droits et de l'écart avec vos besoins futurs.",
        icon: "compass",
      },
    ],
  },
  steps,
  story: {
    titleLines: ["Mon père était", "soignant libéral."],
    body: [
      "Il a exercé vingt ans. J'ai grandi avec les questions qu'il se posait le soir, une fois la tournée terminée, et les décisions prises faute de temps ou d'interlocuteur.",
      "Aujourd'hui encore, je travaille dans un établissement de santé, au contact des soignants. J'ai créé Vigie pour que vous ayez enfin quelqu'un à qui poser ces questions.",
    ],
    cta: { label: "Découvrir le cabinet", href: "/a-propos" },
  },
  network: {
    title: "Qui fait quoi autour de vous",
    client: { title: "Vous", body: "Vous soignez, et vous décidez." },
    vigie:
      "Votre interlocuteur unique. Il prépare vos décisions et coordonne les autres.",
    partners: networkPartners,
  },
  needs: {
    title: "Vos questions",
    items: [
      {
        question: "J'ai déjà un expert-comptable",
        answer:
          "Gardez-le : il tient vos comptes et vos déclarations, et c'est indispensable. Nous intervenons après. Nous lisons ces chiffres, nous les projetons et nous préparons vos décisions, en lien avec lui.",
      },
      {
        question: "Combien ça coûte ?",
        answer:
          "Le premier diagnostic est gratuit. Ensuite, un accompagnement annuel se situe à titre indicatif entre 1 000 et 8 000 euros, selon la taille de votre cabinet. Le montant est fixé par écrit, avant toute intervention.",
      },
      {
        question: "Je n'ai pas le temps",
        answer:
          "C'est la raison d'être du cabinet. Le diagnostic vous demande une heure d'échange et des documents que vous possédez déjà. Ensuite, le travail est de notre côté.",
      },
      paidBy,
      {
        /* Délimite par écrit le périmètre du cabinet. Ne pas la supprimer. */
        question: "Que ne faites-vous pas ?",
        answer:
          "Nous ne tenons pas votre comptabilité, nous ne rédigeons pas d'actes juridiques et nous ne commercialisons aucun placement ni contrat d'assurance. Ces activités relèvent de professions réglementées, avec lesquelles nous travaillons.",
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/* Contact de la page À propos                                                 */
/* -------------------------------------------------------------------------- */

export const contactSection = {
  title: "Parlons de vous",
  subtitle:
    "Choisissez votre profil : quelques questions suffisent, et nous vous répondons sous quarante-huit heures.",
};

/* -------------------------------------------------------------------------- */
/* Notre démarche                                                              */
/* -------------------------------------------------------------------------- */

export const expertise = {
  title: "Nos principes",
  intro:
    "Quatre principes guident chacune de nos interventions, que vous dirigiez une entreprise ou un cabinet de santé.",
  cards: [
    {
      icon: "users" as IconName,
      title: "Un interlocuteur à votre niveau",
      body: "On décide souvent seul. Nous prenons la place du directeur financier à vos côtés : quelqu'un qui connaît votre activité, pose les bonnes questions et dit clairement ce que les chiffres permettent, ou non.",
    },
    {
      icon: "scale" as IconName,
      title: "Indépendance",
      body: "Aucun produit vendu, aucune commission versée par un tiers. Nos honoraires viennent exclusivement de nos clients.",
    },
    {
      icon: "compass" as IconName,
      title: "Une vision d'ensemble",
      body: "Votre comptable connaît vos comptes, votre banquier vos financements, votre assureur vos contrats. Nous relions ces éléments pour vous en donner une lecture cohérente.",
    },
    {
      icon: "line-chart" as IconName,
      title: "Des chiffres, pas des intuitions",
      body: "Tableau de bord, trésorerie projetée sur douze mois, scénarios comparés : nous vous remettons notre travail. Vous pouvez le vérifier, le contester et le conserver.",
    },
  ],
};

export const partners = {
  title: "Un réseau autour de vous",
  body: "Selon les sujets, nous travaillons avec votre expert-comptable, un avocat fiscaliste, un notaire ou votre banque. Chacun exerce son métier dans son périmètre, et vous gardez un seul interlocuteur.",
};

/* -------------------------------------------------------------------------- */
/* Actualités                                                                 */
/* -------------------------------------------------------------------------- */

export const news = {
  title: "[TODO] Titre de section — 1 à 3 mots",
  intro: "[TODO] Paragraphe d'intro — 25 à 40 mots",
  readMoreLabel: "[TODO] Libellé du lien — 2 à 3 mots",
  allLabel: "[TODO] Libellé du bouton — 2 à 4 mots",
  backLabel: "[TODO] Retour à la liste — 3 à 5 mots",
};

/**
 * Articles. Typé pour accueillir un CMS plus tard : remplacer ce tableau
 * par un fetch renvoyant le même type `Post` et rien d'autre ne bouge.
 */
export const posts: Post[] = [];

/* -------------------------------------------------------------------------- */
/* Pages secondaires                                                          */
/* -------------------------------------------------------------------------- */

export type PageSection = {
  title: string;
  body: string[];
  /** Visuel facultatif, posé à côté du texte en deux colonnes. */
  image?: ImageSlot;
};

export type QaItem = {
  question: string;
  answer: string;
};

/**
 * Blocs des mentions légales. `lines` sert aux blocs de coordonnées, dont
 * les lignes doivent rester serrées ; `list` aux énumérations à puces.
 */
export type LegalBlock =
  | { kind: "text"; value: string }
  | { kind: "lines"; items: string[] }
  | { kind: "list"; items: string[] };

export type LegalSection = {
  title: string;
  blocks: LegalBlock[];
};

export const pages = {
  about: {
    eyebrow: "Le cabinet",
    title: "Un cabinet, une conviction",
    lead: "Vigie est né d'un constat simple : les professionnels libéraux de santé, comme les dirigeants de TPE et de PME, pilotent une entreprise sans en avoir les moyens. Pas de directeur financier, pas de tableau de bord, pas d'interlocuteur qui regarde l'ensemble. Le cabinet existe pour occuper cette place, aux côtés de leurs conseils habituels.",
    metaTitle: "À propos — Cabinet Vigie, direction financière externalisée",
    metaDescription:
      "Cabinet Vigie accompagne les TPE, les PME et les professionnels libéraux de santé dans leur pilotage financier. Basé en Alsace, intervention dans toute la France.",
    sections: [
      {
        title: "Ancrés en Alsace, disponibles partout",
        body: [
          "Le cabinet est installé à Lauw, dans le Haut-Rhin. Cet ancrage n'est pas anodin : c'est en Alsace que le projet est né, au contact de cabinets libéraux et de praticiens de terrain. Nos échanges se tiennent aussi bien en présentiel qu'à distance, ce qui nous permet d'accompagner des professionnels partout en France. La proximité tient à la disponibilité, pas au kilométrage.",
        ],
        /* Le fichier est stocké en paysage avec une rotation EXIF : les
           dimensions déclarées sont celles après rotation. */
        image: {
          src: "/a-propos/bureaux.jpg",
          alt: "Les bureaux du cabinet Vigie à Lauw, dans le Haut-Rhin.",
          width: 3024,
          height: 4032,
        } satisfies ImageSlot,
      },
      {
        title: "Maxime Ernst, fondateur",
        body: [
          "Après une classe préparatoire aux grandes écoles, j'ai été formé au Master Finance de Grenoble École de Management. J'ai ensuite travaillé en conseil financier auprès de PME et d'ETI à Paris, sur des sujets de financement et de structure de coûts, puis en optimisation des achats en Suisse. J'exerce aujourd'hui encore au sein d'un établissement de santé suisse, au contact quotidien des soignants.",
        ],
        image: {
          src: "/a-propos/maxime-ernst.png",
          alt: "Portrait de Maxime Ernst, fondateur du cabinet Vigie.",
          width: 1080,
          height: 1350,
        } satisfies ImageSlot,
      },
      {
        title: "Pourquoi ce cabinet existe",
        body: [
          "Mon père a exercé vingt ans comme professionnel libéral de santé. J'ai grandi avec les questions qu'il se posait le soir, une fois la tournée terminée, et les décisions prises faute de temps ou d'interlocuteur. Arbitre de football depuis huit ans, j'ai appris à observer, à rester impartial et à décider sous pression. C'est exactement ce qu'on attend d'une vigie : regarder plus loin, et alerter avant.",
        ],
      },
    ] as PageSection[],
  },

  approach: {
    eyebrow: "Le cabinet",
    title: "Notre démarche",
    lead: "Un directeur financier à temps partagé, c'est d'abord une façon de travailler : avec vos chiffres, avec vos conseils habituels, et toujours de votre côté.",
    metaTitle: "Notre démarche",
    metaDescription:
      "Indépendance, vision d'ensemble, décisions chiffrées : les principes de travail du cabinet Vigie, direction financière externalisée en Alsace.",
  },

  faq: {
    eyebrow: "[TODO] Eyebrow — 2 à 4 mots",
    title: "[TODO] Titre de page — 2 à 5 mots",
    lead: "[TODO] Chapô — 40 à 60 mots",
    metaTitle: "[TODO] Title SEO — 50 à 60 caractères",
    metaDescription: "[TODO] Description SEO — 150 à 160 caractères",
    items: [
      { question: "[TODO] Question 1 — 6 à 12 mots", answer: "[TODO] Réponse 1 — 40 à 80 mots" },
      { question: "[TODO] Question 2 — 6 à 12 mots", answer: "[TODO] Réponse 2 — 40 à 80 mots" },
      { question: "[TODO] Question 3 — 6 à 12 mots", answer: "[TODO] Réponse 3 — 40 à 80 mots" },
      { question: "[TODO] Question 4 — 6 à 12 mots", answer: "[TODO] Réponse 4 — 40 à 80 mots" },
      { question: "[TODO] Question 5 — 6 à 12 mots", answer: "[TODO] Réponse 5 — 40 à 80 mots" },
      { question: "[TODO] Question 6 — 6 à 12 mots", answer: "[TODO] Réponse 6 — 40 à 80 mots" },
    ] as QaItem[],
  },

  news: {
    eyebrow: "[TODO] Eyebrow — 2 à 4 mots",
    title: "[TODO] Titre de page — 1 à 3 mots",
    lead: "[TODO] Chapô — 40 à 60 mots",
    metaTitle: "[TODO] Title SEO — 50 à 60 caractères",
    metaDescription: "[TODO] Description SEO — 150 à 160 caractères",
  },

  contact: {
    eyebrow: "[TODO] Eyebrow — 2 à 4 mots",
    title: "[TODO] Titre de page — 2 à 5 mots",
    lead: "[TODO] Chapô — 40 à 60 mots",
    metaTitle: "[TODO] Title SEO — 50 à 60 caractères",
    metaDescription: "[TODO] Description SEO — 150 à 160 caractères",
    /** Colonne d'informations pratiques, à gauche du formulaire. */
    infoTitle: "[TODO] Titre bloc infos — 3 à 5 mots",
    infoBody: "[TODO] Paragraphe — 30 à 50 mots",
    /** Titre posé au-dessus du formulaire. Les libellés des champs sont
        partagés avec l'accueil : voir `contactForm` plus haut. */
    formTitle: "[TODO] Titre du formulaire — 3 à 6 mots",
  },

  /**
   * Mentions légales, fournies telles quelles par le client.
   * Texte juridique : ne rien reformuler sans son accord.
   * La numérotation des articles est celle de sa rédaction — elle saute
   * volontairement le 5, et l'article 7 renvoie à « l'article 1 ».
   */
  legal: {
    eyebrow: "Informations légales",
    title: "Mentions légales",
    lead: "Informations relatives à l'éditeur du site, à son hébergement, au périmètre de son activité et au traitement de vos données personnelles.",
    metaTitle: "Mentions légales — Vigie",
    metaDescription:
      "Mentions légales du cabinet Vigie : éditeur, hébergeur, périmètre d'activité, propriété intellectuelle et traitement des données personnelles.",
    updatedAt: "12 septembre 2026",
    sections: [
      {
        title: "1. Éditeur du site",
        blocks: [
          { kind: "text", value: "Le site cabinet-vigie.fr est édité par :" },
          {
            kind: "lines",
            items: [
              "Maxime ERNST, entrepreneur individuel (EI)",
              "Exerçant sous le nom commercial Cabinet Vigie",
              "Siège : 12 bis rue de Bourbach le Bas, 68290 Lauw, France",
              "SIREN : 109512293",
              "Code APE : 7022Z",
              "Numéro de TVA intracommunautaire : non applicable",
              "TVA non applicable, article 293 B du Code général des impôts.",
              "Adresse électronique : ernst.maxime@cabinet-vigie.fr",
            ],
          },
          {
            kind: "text",
            value:
              "Activité : conseil pour les affaires et autres conseils de gestion — activité libérale non réglementée.",
          },
        ],
      },
      {
        title: "2. Directeur de la publication",
        blocks: [
          {
            kind: "text",
            value: "Maxime ERNST, en sa qualité d'entrepreneur individuel.",
          },
        ],
      },
      {
        title: "3. Hébergement",
        blocks: [
          { kind: "text", value: "Le site est hébergé par :" },
          {
            kind: "lines",
            items: [
              "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com",
              "Nom de domaine enregistré auprès de : Google Workspace",
            ],
          },
        ],
      },
      {
        title: "4. Nature de l'activité et périmètre d'intervention",
        blocks: [
          {
            kind: "text",
            value:
              "Cabinet Vigie exerce une activité de conseil en gestion et en organisation. Ses prestations consistent en l'analyse, le diagnostic et le pilotage financier de l'activité de ses clients, ainsi qu'en la coordination des professionnels qui les accompagnent.",
          },
          {
            kind: "text",
            value:
              "Cabinet Vigie n'exerce aucune activité réglementée. En particulier, le cabinet :",
          },
          {
            kind: "list",
            items: [
              "ne fournit aucun service de conseil en investissement financier et n'est pas enregistré en qualité de conseiller en investissements financiers ;",
              "n'exerce aucune activité d'intermédiation en assurance ou en opérations de banque et services de paiement, et n'est pas immatriculé à l'ORIAS ;",
              "ne réalise aucun acte relevant du monopole de l'expert-comptable, notamment la tenue, la centralisation, l'ouverture et l'arrêté des comptes ;",
              "ne délivre aucune consultation juridique à titre principal et ne rédige aucun acte sous seing privé pour autrui.",
            ],
          },
          {
            kind: "text",
            value:
              "Les prestations relevant de ces domaines sont assurées par les professionnels habilités avec lesquels le cabinet travaille en partenariat, sous leur seule responsabilité.",
          },
        ],
      },
      {
        title: "6. Propriété intellectuelle",
        blocks: [
          {
            kind: "text",
            value:
              "L'ensemble des éléments composant le site — structure, textes, marques, logos, illustrations, documents téléchargeables — est la propriété exclusive de Maxime ERNST ou fait l'objet d'une autorisation d'utilisation.",
          },
          {
            kind: "text",
            value:
              "Toute reproduction, représentation, modification ou exploitation, totale ou partielle, par quelque procédé que ce soit et sur quelque support que ce soit, sans autorisation écrite préalable, est interdite et constituerait une contrefaçon au sens des articles L.335-2 et suivants du Code de la propriété intellectuelle.",
          },
        ],
      },
      {
        title: "7. Données personnelles",
        blocks: [
          {
            kind: "text",
            value:
              "Responsable du traitement : Maxime ERNST, aux coordonnées indiquées à l'article 1.",
          },
          {
            kind: "text",
            value:
              "Données collectées : les informations transmises volontairement via le formulaire de contact, à savoir nom, prénom, adresse électronique, profession et structure d'exercice le cas échéant, tranche de chiffre d'affaires, projet, et les éléments relatifs à la situation décrite par l'utilisateur.",
          },
          {
            kind: "text",
            value:
              "Finalité : répondre aux demandes de contact et, le cas échéant, établir une relation contractuelle.",
          },
          {
            kind: "text",
            value:
              "Base légale : l'intérêt légitime du responsable de traitement à répondre aux sollicitations qui lui sont adressées, et l'exécution de mesures précontractuelles prises à la demande de l'utilisateur.",
          },
          {
            kind: "text",
            value:
              "Destinataires : les données sont destinées au seul responsable de traitement. Elles ne font l'objet d'aucune cession, location ou transmission à des tiers à des fins commerciales.",
          },
          {
            kind: "text",
            value:
              "Durée de conservation : 36 mois à compter du dernier contact pour les demandes n'ayant pas abouti à une relation contractuelle.",
          },
          {
            /* Le texte fourni portait « par courrier électronique à X » ;
               l'adresse de l'article 1 a été reprise. À confirmer. */
            kind: "text",
            value:
              "Droits : conformément au Règlement (UE) 2016/679 et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données. Ces droits s'exercent par courrier électronique à ernst.maxime@cabinet-vigie.fr ou par courrier postal à l'adresse du siège.",
          },
          {
            kind: "text",
            value:
              "Vous disposez également du droit d'introduire une réclamation auprès de la Commission Nationale de l'Informatique et des Libertés (CNIL), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07 — www.cnil.fr",
          },
        ],
      },
      {
        title: "8. Cookies",
        blocks: [
          {
            kind: "text",
            value:
              "Le site ne dépose aucun cookie de mesure d'audience ni de suivi publicitaire. Seuls peuvent être utilisés des cookies strictement nécessaires au fonctionnement du site, qui ne requièrent pas de consentement préalable.",
          },
        ],
      },
      {
        title: "9. Responsabilité",
        blocks: [
          {
            kind: "text",
            value:
              "Les informations publiées sur le site sont fournies à titre général et informatif. Elles ne constituent ni un conseil personnalisé, ni un engagement contractuel, et ne sauraient se substituer à une analyse individuelle de votre situation.",
          },
          {
            kind: "text",
            value:
              "Cabinet Vigie s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées, sans pouvoir garantir leur exhaustivité. La responsabilité de l'éditeur ne saurait être engagée à raison de l'utilisation faite de ces informations.",
          },
          {
            kind: "text",
            value:
              "Le site peut comporter des liens vers des sites tiers. L'éditeur n'exerce aucun contrôle sur leur contenu et décline toute responsabilité à cet égard.",
          },
        ],
      },
      {
        title: "10. Droit applicable",
        blocks: [
          {
            kind: "text",
            value:
              "Les présentes mentions légales sont soumises au droit français. En cas de litige, et à défaut de résolution amiable, les tribunaux français seront seuls compétents.",
          },
        ],
      },
    ] as LegalSection[],
  },
};
