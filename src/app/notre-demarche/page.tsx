import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { Expertise } from "@/components/sections/Expertise";
import { PageHero } from "@/components/sections/PageHero";
import { Partners } from "@/components/sections/Partners";
import { pages } from "@/content/site";

const page = pages.approach;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  openGraph: { title: page.metaTitle, description: page.metaDescription },
};

export default function ApproachPage() {
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} lead={page.lead} />
      <Expertise />
      <Partners />
      <ContactSection />
    </>
  );
}
