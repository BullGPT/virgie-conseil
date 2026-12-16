import type { HomeContent } from "@/content/site";
import { ContactSection } from "./ContactSection";
import { Expertise } from "./Expertise";
import { Hero } from "./Hero";
import { Needs } from "./Needs";
import { Offer } from "./Offer";
import { ParentCompany } from "./ParentCompany";
import { Partners } from "./Partners";
import { Solutions } from "./Solutions";

/** Page de profil : même structure pour tous, seul le contenu change. */
export function ProfileHome({ content }: { content: HomeContent }) {
  return (
    <>
      <Hero content={content.hero} />
      <Solutions content={content.solutions} />
      <Offer content={content.offer} />
      <Needs content={content.needs} />
      <ContactSection />
      <Expertise content={content.expertise} />
      <Partners content={content.partners} />
      <ParentCompany content={content.parentCompany} />
    </>
  );
}
