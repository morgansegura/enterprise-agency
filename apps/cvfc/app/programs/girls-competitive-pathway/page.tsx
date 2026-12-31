import type { Metadata } from "next";

import { GirlsCompetitivePathwayScreen } from "@/components/screen/girls-competitive-pathway-screen";
import { metadataForPage } from "@/lib/seo";

export function generateMetadata(): Promise<Metadata> {
  return metadataForPage({
    slug: "programs/girls-competitive-pathway",
    path: "/programs/girls-competitive-pathway",
    title: "Girls DPL and NPL Club Soccer in San Diego",
    description:
      "Girls club soccer in Chula Vista, U10 to U19: DPL, NPL and SoCal Flight, with GA applications in. Built for college visibility. Free evaluations year-round.",
  });
}

export default function Page() {
  return <GirlsCompetitivePathwayScreen />;
}
