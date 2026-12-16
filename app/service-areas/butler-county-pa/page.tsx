import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Butler County PA",
  description: "Exposed-fastener and standing seam metal roofing, metal siding, and commercial exteriors for homes and properties across Butler County, Pennsylvania.",
  path: "/service-areas/butler-county-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Butler County",
        path: "/service-areas/butler-county-pa",
        intro: "Roofing, siding, garages, and pole buildings for homes, small towns, and rural properties across Butler County.",
        planning: "Lot access and roof shape vary between neighborhoods and working properties. Photos of the driveway and the roof help us plan the visit.",
      }}
    />
  );
}
