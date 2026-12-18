import Link from "next/link";
import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Cranberry Township PA",
  description: "Residential and commercial metal roofing and siding in Cranberry Township, PA, including exposed-fastener roofs on homes.",
  path: "/service-areas/cranberry-township-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Cranberry Township",
        heading: "Roofing and siding in Cranberry Township",
        path: "/service-areas/cranberry-township-pa",
        intro: (
          <>
            We do roofing and siding in Cranberry Township. We replace siding on homes and install metal roofs on{" "}
            <Link href="/commercial">commercial buildings</Link>.
          </>
        ),
        estimateFirst: true,
      }}
    />
  );
}
