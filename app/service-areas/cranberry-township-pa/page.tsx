import Link from "next/link";
import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing & Siding in Cranberry Township, PA",
  description:
    "We replace shingle roofs and siding on homes in Cranberry Township, Wexford, Gibsonia, and nearby communities, and install metal roofing on local buildings.",
  path: "/service-areas/cranberry-township-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Cranberry Township",
        heading: "Roofing and siding in Cranberry Township, PA",
        path: "/service-areas/cranberry-township-pa",
        intro: (
          <>
            We replace shingle roofs and siding on homes in Cranberry Township and nearby communities,
            including Wexford, Gibsonia, and Mars. We also install metal roofs and siding on local commercial
            buildings. If you have not chosen a roofing material yet,{" "}
            <Link href="/roof-replacement">roof replacement</Link> compares shingles and metal.
          </>
        ),
        services: ["metal-roofing", "shingle-roofing", "roof-replacement", "roof-repair", "commercial"],
      }}
    />
  );
}
