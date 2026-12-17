/* ==========================================================================
   VIGIE — CONTENU DE LA PAGE TPE / PME
   Mêmes règles de vocabulaire que la page santé : voir « VIGILANCE
   RÉGLEMENTAIRE » dans content/site.ts. Point propre à cette page : le
   cabinet prépare les chiffres d'une demande de financement, il n'est jamais
   intermédiaire auprès d'une banque.
   Les textes s'appuient sur la page et les posts LinkedIn de Maxime Ernst.
   ========================================================================== */

import {
  independence,
  networkPartners,
  paidBy,
  steps,
  type HomeContent,
} from "./site";

export const tpePme: HomeContent = {
  hero: {
    eyebrow: "Direction financière externalisée",
    /** Signature du cabinet auprès des entreprises. */
    title: "Vous entreprenez. Nous veillons.",
    body: "Un directeur financier à temps partagé pour vos décisions importantes : acheter vos locaux, investir, piloter votre trésorerie. Le premier diagnostic est gratuit.",
    note: independence,
    primaryCta: { label: "Parler de mon projet", href: "/tpe-pme#contact" },
    secondaryCta: { label: "Comment ça se passe", href: "/tpe-pme#demarche" },
  },

  solutions: {
    title: "Ce que nous faisons pour vous",
    cards: [
      {
        title: "Trésorerie",
        description:
          "Savoir où vous en serez dans trois mois, et agir avant, pas après.",
        icon: "wallet",
      },
      {
        title: "Rentabilité",
        description:
          "Un tableau de bord simple, pour voir ce qui rapporte vraiment.",
        icon: "line-chart",
      },
      {
        title: "Locaux et investissements",
        description:
          "Combien emprunter, comment financer, quel projet tient la route.",
        icon: "landmark",
      },
      {
        title: "Rémunération du dirigeant",
        description:
          "Vos options comparées, chiffres à l'appui, avec votre expert-comptable.",
        icon: "hand-coins",
      },
    ],
  },

  steps,

  story: {
    titleLines: ["Une petite entreprise", "ne peut pas tout embaucher."],
    body: [
      "J'ai travaillé en conseil financier auprès de PME et d'ETI. Je me suis rendu compte que les petites entreprises n'avaient pas la capacité d'embaucher quelqu'un pour s'occuper à 100 % de leur activité financière et administrative.",
      "Alors c'est le dirigeant qui s'en charge, le soir, après sa journée. J'ai créé Vigie pour être cette personne, à temps partagé.",
    ],
    cta: { label: "Découvrir le cabinet", href: "/a-propos" },
  },

  network: {
    title: "Qui fait quoi autour de vous",
    client: { title: "Vous", body: "Vous dirigez, et vous décidez." },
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
          "Le premier diagnostic est gratuit. Ensuite, nos honoraires dépendent de la taille de votre entreprise et du suivi choisi. Le montant est fixé par écrit, avant toute intervention.",
      },
      {
        question: "M'aidez-vous à obtenir un financement ?",
        answer:
          "Nous préparons vos chiffres : besoin réel, prévisionnel, capacité de remboursement. Vous présentez ensuite votre projet à la banque de votre choix. Nous ne sommes pas intermédiaires et ne percevons rien de la banque.",
      },
      paidBy,
      {
        /* Délimite par écrit le périmètre du cabinet. Ne pas la supprimer. */
        question: "Que ne faites-vous pas ?",
        answer:
          "Nous ne tenons pas votre comptabilité, nous ne rédigeons pas d'actes juridiques, nous ne négocions pas de crédit en votre nom et nous ne commercialisons aucun placement ni contrat d'assurance. Ces activités relèvent de professions réglementées, avec lesquelles nous travaillons.",
      },
    ],
  },
};
