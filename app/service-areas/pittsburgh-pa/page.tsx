import Link from "next/link";
import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing & Siding in Pittsburgh, PA",
  description:
    "We install metal roofing and replace shingle roofs and siding on homes in Pittsburgh and Allegheny County. We also work on commercial metal roofs and siding.",
  path: "/service-areas/pittsburgh-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Greater Pittsburgh",
        heading: "Roofing and siding in Pittsburgh, PA",
        path: "/service-areas/pittsburgh-pa",
        intro: (
          <>
            We install <Link href="/metal-roofing" aria-label="Metal roofing in Greater Pittsburgh">metal roofing</Link>{" "}
            and replace shingle roofs and siding on homes around Pittsburgh and Allegheny County, including
            Sewickley, Franklin Park, McCandless, and Allison Park. If the roof needs to be replaced and you
            have not chosen shingles or metal, start with{" "}
            <Link href="/roof-replacement">roof replacement</Link>. We also work on metal roofs and siding
            for commercial buildings.
          </>
        ),
        services: ["metal-roofing", "shingle-roofing", "roof-replacement", "roof-repair", "commercial"],
      }}
    />
  );
}
