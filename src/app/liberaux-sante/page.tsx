import type { Metadata } from "next";
import { ProfileHome } from "@/components/sections/ProfileHome";
import { liberauxSante } from "@/content/site";

const title = "Vigie — Direction financière externalisée pour les libéraux de santé";
const description =
  "Vigie accompagne les professionnels libéraux de santé dans le pilotage financier de leur activité : trésorerie, charges, structuration. Premier diagnostic gratuit.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description },
};

export default function LiberauxSantePage() {
  return <ProfileHome profile="liberaux-sante" content={liberauxSante} />;
}
