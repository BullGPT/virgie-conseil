import type { ProfileId } from "@/content/profiles";
import type { HomeContent } from "@/content/site";
import { FormSection } from "./FormSection";
import { Hero } from "./Hero";
import { Needs } from "./Needs";
import { Network } from "./Network";
import { Offer } from "./Offer";
import { ParentCompany } from "./ParentCompany";
import { Solutions } from "./Solutions";

/** Page de profil : même structure pour tous, seul le contenu change. */
export function ProfileHome({
  profile,
  content,
}: {
  profile: ProfileId;
  content: HomeContent;
}) {
  return (
    <>
      <Hero content={content.hero} />
      <ParentCompany content={content.story} />
      <Network content={content.network} />
      <Solutions content={content.solutions} />
      <Offer content={content.steps} />
      <FormSection profile={profile} />
      <Needs content={content.needs} />
    </>
  );
}
