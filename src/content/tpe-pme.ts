/* ==========================================================================
   VIGIE — CONTENU DE LA PAGE TPE / PME
   Même structure que la page des libéraux de santé (content/site.ts) et
   mêmes règles de vocabulaire : voir « VIGILANCE RÉGLEMENTAIRE » là-bas.
   Point propre à cette page : le cabinet prépare les chiffres d'une demande
   de financement, il n'est jamais intermédiaire auprès d'une banque.
   Les textes s'appuient sur la page et les posts LinkedIn de Maxime Ernst.
   ========================================================================== */

import { offer, type HomeContent } from "./site";

export const tpePme: HomeContent = {
  hero: {
    eyebrow: "Direction financière externalisée",
    /** Signature du cabinet auprès des entreprises. */
    title: "Vous entreprenez. Nous veillons.",
    body: "Acheter vos locaux, arbitrer un investissement, savoir où vous en serez dans six mois : ces décisions à fort enjeu se prennent souvent seul, entre deux urgences. Vigie est le directeur financier que votre entreprise n'a pas encore les moyens d'embaucher. Nous ne vendons aucun produit et ne percevons aucune commission d'un tiers.",
    primaryCta: { label: "Demander un audit", href: "/tpe-pme#contact" },
    secondaryCta: { label: "Notre démarche", href: "/tpe-pme#savoir-faire" },
  },

  solutions: {
    title: "Nos domaines d'intervention",
    cards: [
      {
        title: "Trésorerie",
        description:
          "Une projection sur douze mois et un suivi des encaissements. Vous savez où vous en serez dans trois mois, et vous agissez avant, pas après.",
        icon: "wallet",
      },
      {
        title: "Rentabilité",
        description:
          "Un tableau de bord simple, pour voir ce qui rapporte vraiment. Et une revue de vos dépenses : assurances, banque, fournisseurs.",
        icon: "line-chart",
      },
      {
        title: "Locaux et investissements",
        description:
          "Budget, capacité de remboursement, scénarios de financement. Vous savez combien emprunter et quel projet tient la route.",
        icon: "landmark",
      },
      {
        title: "Rémunération du dirigeant",
        description:
          "Analyse comparative entre salaire, dividendes et réserves. Chiffrage précis, mise en œuvre avec votre expert-comptable.",
        icon: "hand-coins",
      },
    ],
  },

  offer: {
    ...offer,
    intro: [
      "Chaque entreprise a ses contraintes. Un dirigeant qui vient de se lancer n'a pas les mêmes besoins qu'une PME établie depuis quinze ans. Nos interventions s'adaptent à votre situation, à votre disponibilité et au niveau d'accompagnement que vous souhaitez.",
      offer.intro[1],
    ],
    cards: [
      {
        ...offer.cards[0],
        body: "Un état des lieux complet de votre situation financière. Analyse de vos marges, de vos charges et de vos échéances. Restitution chiffrée sous trois semaines. Gratuit et sans engagement.",
      },
      offer.cards[1],
      {
        ...offer.cards[2],
        body: "Une question précise, une décision à prendre : acheter vos locaux, investir, vous associer, transmettre. Nous intervenons sur un périmètre défini, avec un livrable et un délai.",
      },
    ],
  },

  needs: {
    title: "Les questions que vous vous posez",
    intro:
      "Voici, en version simple et sans détour, les réponses aux questions qui se posent avant un premier échange.",
    image: { src: "/faq.png", alt: "", width: 1536, height: 1024 },
    items: [
      {
        question: "Un directeur financier externalisé, concrètement ?",
        answer:
          "Dans une grande entreprise, quelqu'un s'occupe des chiffres à plein temps : il anticipe la trésorerie, éclaire les investissements, prépare les discussions avec la banque. Dans une TPE ou une PME, c'est le dirigeant, le soir, après sa journée. Nous jouons ce rôle à temps partagé. Vous avez un directeur financier, sans en embaucher un.",
      },
      {
        question: "J'ai déjà un expert-comptable",
        answer:
          "C'est indispensable, et nous ne le remplaçons pas. Votre expert-comptable tient vos comptes, établit votre bilan et vos déclarations : c'est son métier et il en a le monopole. Le nôtre commence après. Lire ces chiffres, les projeter, préparer vos décisions et coordonner vos interlocuteurs. Nous travaillons avec lui, jamais à sa place.",
      },
      {
        question: "Mon entreprise est-elle trop petite ?",
        answer:
          "Une entreprise n'a pas besoin d'un service financier pour avoir besoin d'un regard financier. Un recrutement, un investissement ou un creux de trésorerie pèsent même davantage sur une petite structure. L'audit initial sert à vérifier que nous vous serions utiles. Si ce n'est pas le cas, nous vous le disons.",
      },
      {
        question: "Combien coûte un accompagnement ?",
        answer:
          "Nos honoraires dépendent de la taille de votre entreprise et du niveau d'accompagnement. Ils sont fixés à l'avance, par écrit, avant toute intervention. L'audit initial est gratuit : vous connaissez nos conclusions et le montant de nos honoraires avant de vous engager.",
      },
      {
        question: "Comment êtes-vous rémunéré ?",
        answer:
          "Uniquement par nos clients. Nous ne vendons aucun produit financier ou d'assurance, nous ne percevons aucune commission, aucune rétrocession, aucun apport d'affaires de la part d'un tiers. Personne d'autre que vous ne nous paie. C'est ce qui garantit que nos recommandations ne servent que votre intérêt.",
      },
      {
        question: "Comment se déroule une intervention ?",
        answer:
          "En deux temps. D'abord un diagnostic : nous réunissons vos éléments, nous analysons, nous vous restituons un document chiffré et hiérarchisé. Ensuite seulement la mise en œuvre, avec les professionnels habilités selon les sujets — votre expert-comptable, un avocat, un notaire. Vous décidez à chaque étape.",
      },
      {
        question: "M'aidez-vous à obtenir un financement ?",
        answer:
          "Nous préparons vos chiffres : le besoin réel, le prévisionnel, la capacité de remboursement. Vous présentez ensuite votre projet à la banque de votre choix, avec des réponses précises. Nous n'intervenons pas comme intermédiaire et ne percevons rien de la banque.",
      },
      {
        question: "Que ne faites-vous pas ?",
        answer:
          "Nous ne tenons pas votre comptabilité, nous ne rédigeons pas d'actes juridiques, nous ne négocions pas de crédit en votre nom et nous ne commercialisons aucun placement ni contrat d'assurance. Ces activités relèvent de professions réglementées. Notre métier est le pilotage financier de votre entreprise et la coordination de vos interlocuteurs.",
      },
    ],
  },

  expertise: {
    title: "Notre démarche",
    intro:
      "Quatre principes guident chacune de nos interventions. Ils expliquent ce que nous apportons à des dirigeants déjà entourés d'un expert-comptable, d'un banquier et d'un assureur.",
    cards: [
      {
        icon: "users",
        title: "Un interlocuteur à votre niveau",
        body: "Un dirigeant décide souvent seul. Nous prenons la place du directeur financier à ses côtés : quelqu'un qui connaît l'entreprise, pose les bonnes questions et dit clairement ce que les chiffres permettent, ou non.",
      },
      {
        icon: "scale",
        title: "Indépendance complète",
        body: "Aucun produit vendu, aucune commission perçue d'un tiers, aucun partenariat rémunéré. Nos honoraires viennent exclusivement de nos clients. Nos recommandations n'ont donc pas d'autre objectif que l'amélioration de votre situation.",
      },
      {
        icon: "compass",
        title: "Une vision d'ensemble",
        body: "Votre comptable connaît vos comptes, votre banquier vos financements, votre assureur vos contrats. Personne ne rapproche ces éléments. C'est exactement ce que nous faisons : relier, arbitrer, et vous présenter une lecture cohérente de votre entreprise.",
      },
      {
        icon: "line-chart",
        title: "Des chiffres, pas des intuitions",
        body: "Tableau de bord, trésorerie projetée sur douze mois, scénarios avant chaque investissement : nos recommandations reposent sur un travail que nous vous remettons. Vous pouvez le vérifier, le contester et le conserver.",
      },
    ],
  },

  partners: {
    title: "Un réseau autour de vous",
    body: "Nous travaillons en coordination avec des partenaires de confiance : avocat fiscaliste, experts-comptables, notaires. Chacun exerce son métier dans son périmètre, et vous gardez un seul interlocuteur. Notre rôle est de faire circuler l'information entre eux et de préparer vos décisions.",
  },

  parentCompany: {
    titleLines: ["Observer, rester impartial,", "décider sous pression."],
    body: "Huit ans d'arbitrage de football m'ont appris ces trois réflexes. C'est exactement le rôle d'une vigie. Avant de créer le cabinet, j'ai travaillé en conseil financier auprès de PME et d'ETI à Paris, sur des sujets de financement et de structure de coûts, puis en optimisation des achats en Suisse. J'ai fondé Vigie pour que chaque décision importante de votre entreprise soit prise en connaissance de cause.",
    cta: { label: "Découvrir le cabinet", href: "/a-propos" },
  },
};
