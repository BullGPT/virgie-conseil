import type { Metadata } from "next";
import { ProfileHome } from "@/components/sections/ProfileHome";
import { tpePme } from "@/content/tpe-pme";

const title = "Vigie — Direction financière externalisée pour TPE et PME";
const description =
  "Vigie accompagne les dirigeants de TPE et de PME dans leur pilotage financier : trésorerie, rentabilité, investissements, rémunération. Premier diagnostic gratuit.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description },
};

export default function TpePmePage() {
  return <ProfileHome profile="tpe-pme" content={tpePme} />;
}
