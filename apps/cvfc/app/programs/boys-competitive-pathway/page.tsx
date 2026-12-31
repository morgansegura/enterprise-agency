import type { Metadata } from "next";

import { BoysCompetitivePathwayScreen } from "@/components/screen/boys-competitive-pathway-screen";
import { metadataForPage } from "@/lib/seo";

export function generateMetadata(): Promise<Metadata> {
  return metadataForPage({
    slug: "programs/boys-competitive-pathway",
    path: "/programs/boys-competitive-pathway",
    title: "Boys MLS NEXT and Elite Academy Soccer in San Diego",
    description:
      "Boys club soccer in Chula Vista from U10 to U19: MLS NEXT, Elite Academy, EA II and SoCal Flight, with alumni in MLS and Liga MX. Free evaluations year-round.",
  });
}

export default function Page() {
  return <BoysCompetitivePathwayScreen />;
}
