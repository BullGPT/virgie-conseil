/* ==========================================================================
   FORMULAIRES DE CONTACT
   Un formulaire court par profil. Ajouter, retirer ou renommer une question
   se fait ici : l'affichage, la vérification et l'e-mail reçu suivent.
   ========================================================================== */

import type { ProfileId } from "./profiles";

export type FormField = {
  name: string;
  label: string;
  kind: "text" | "email" | "select" | "textarea";
  required?: boolean;
  /** Choix du menu déroulant. */
  options?: string[];
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
  maxLength: number;
  /** Occupe toute la largeur sur ordinateur. */
  wide?: boolean;
};

export type ProfileForm = {
  title: string;
  intro: string;
  fields: FormField[];
};

const fullName: FormField = {
  name: "fullName",
  label: "Nom complet",
  kind: "text",
  required: true,
  autoComplete: "name",
  maxLength: 120,
};

const email: FormField = {
  name: "email",
  label: "E-mail",
  kind: "email",
  required: true,
  autoComplete: "email",
  maxLength: 160,
};

const noAnswer = "Je préfère en parler de vive voix";

export const forms: Record<ProfileId, ProfileForm> = {
  "tpe-pme": {
    title: "Parlons de votre projet",
    intro:
      "Cinq questions, une minute. Nous vous répondons sous quarante-huit heures.",
    fields: [
      fullName,
      email,
      {
        name: "revenue",
        label: "Chiffre d'affaires annuel",
        kind: "select",
        required: true,
        options: [
          "Moins de 100 000 €",
          "De 100 000 à 500 000 €",
          "De 500 000 à 1 million €",
          "De 1 à 5 millions €",
          "Plus de 5 millions €",
          "Entreprise en création",
          noAnswer,
        ],
        maxLength: 80,
      },
      {
        name: "project",
        label: "Votre projet",
        kind: "select",
        required: true,
        options: [
          "Acheter ou louer des locaux",
          "Investir (matériel, véhicules, travaux)",
          "Mieux piloter ma trésorerie",
          "Améliorer ma rentabilité",
          "Revoir ma rémunération",
          "M'associer, reprendre ou transmettre",
          "Autre projet",
          "Pas de projet précis, juste une question",
        ],
        maxLength: 80,
      },
      {
        name: "message",
        label: "Votre question",
        kind: "textarea",
        placeholder: "Exemple : est-ce le bon moment pour acheter mes locaux ?",
        maxLength: 4000,
      },
    ],
  },

  "liberaux-sante": {
    title: "Parlons de votre situation",
    intro:
      "Six questions, une minute. Nous vous répondons sous quarante-huit heures.",
    fields: [
      fullName,
      email,
      {
        name: "profession",
        label: "Profession",
        kind: "select",
        required: true,
        options: [
          "Infirmier, infirmière",
          "Médecin généraliste",
          "Médecin spécialiste",
          "Chirurgien-dentiste",
          "Kinésithérapeute",
          "Pharmacien, pharmacienne",
          "Sage-femme",
          "Orthophoniste",
          "Orthoptiste",
          "Pédicure-podologue",
          "Ostéopathe",
          "Psychologue",
          "Autre profession de santé",
        ],
        maxLength: 80,
      },
      {
        name: "structure",
        label: "Structure d'exercice",
        kind: "select",
        required: true,
        options: [
          "Entreprise individuelle",
          "Micro-entreprise (micro-BNC)",
          "SELARL",
          "SELAS",
          "SCP",
          "SCM",
          "SISA ou maison de santé",
          "Autre société",
          "Remplaçant ou collaborateur",
          "Pas encore installé",
          "Je ne sais pas",
        ],
        maxLength: 80,
      },
      {
        name: "revenue",
        wide: true,
        label: "Chiffre d'affaires annuel",
        kind: "select",
        required: true,
        options: [
          "Moins de 50 000 €",
          "De 50 000 à 100 000 €",
          "De 100 000 à 200 000 €",
          "De 200 000 à 500 000 €",
          "Plus de 500 000 €",
          noAnswer,
        ],
        maxLength: 80,
      },
      {
        name: "message",
        label: "Ce qui vous préoccupe",
        kind: "textarea",
        placeholder: "Exemple : mes cotisations me surprennent chaque année.",
        hint: "N'indiquez aucune information sur vos patients.",
        maxLength: 4000,
      },
    ],
  },
};

export const formLabels = {
  selectPlaceholder: "Choisir",
  optionalSuffix: "(facultatif)",
  submit: "Envoyer",
  sending: "Envoi en cours",
  successTitle: "C'est envoyé, merci.",
  success: "Nous vous répondons sous quarante-huit heures.",
  /* Relais si l'envoi automatique échoue : les réponses partent depuis la
     messagerie du visiteur, pour qu'aucune demande ne se perde. */
  fallbackTitle: "Une dernière étape",
  fallback:
    "Vos réponses sont prêtes dans un e-mail. Il ne reste plus qu'à l'envoyer.",
  fallbackAction: "Ouvrir l'e-mail",
  fallbackDirect: "Rien ne s'ouvre ? Écrivez-nous ou appelez-nous :",
  fallbackBack: "Modifier mes réponses",
  errorSummary: "Il manque une réponse. Vérifiez les champs signalés.",
  errorRequired: "Réponse nécessaire",
  errorEmail: "Adresse e-mail invalide",
  errorTooLong: "Texte trop long",
  errorOption: "Choisissez une réponse dans la liste",
  direct: "Vous préférez le direct ?",
  consent:
    "Vos réponses servent uniquement à vous répondre. Elles ne sont ni cédées ni revendues.",
};
