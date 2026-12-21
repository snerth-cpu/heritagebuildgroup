import Link from "next/link";
import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Pittsburgh PA",
  description: "Exposed-fastener and standing seam metal roofing, metal siding, and commercial exteriors throughout Pittsburgh and Greater Pittsburgh, PA.",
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
            and replace shingle roofs and siding on homes around Pittsburgh. We also work on metal roofs and
            siding for commercial buildings.
          </>
        ),
        services: ["metal-roofing", "shingle-roofing", "commercial"],
      }}
    />
  );
}
