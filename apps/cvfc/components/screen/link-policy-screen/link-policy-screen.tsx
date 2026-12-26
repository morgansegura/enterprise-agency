import { LegalLayout } from "@/components/feature/legal-layout";
import { getPage } from "@/lib/cms";
import { pageHeroFromPage } from "@/lib/cms-blocks";
import { legalSectionsFromPage } from "@/lib/legal";
import { LINK_POLICY } from "@/data/legal/link-policy";

export async function LinkPolicyScreen() {
  const page = await getPage("link-policy");
  const hero = pageHeroFromPage(page);
  return (
    <LegalLayout
      eyebrow={hero?.eyebrow || "Legal"}
      title={hero?.heading || LINK_POLICY.title}
      path="/link-policy"
      lastUpdated={LINK_POLICY.lastUpdated}
      intro={LINK_POLICY.intro}
      sections={legalSectionsFromPage(page) ?? LINK_POLICY.sections}
    />
  );
}
