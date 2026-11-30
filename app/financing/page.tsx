import { FinancingPageContent } from "@/components/financing";
import {
  FINANCING_META_DESCRIPTION,
  FINANCING_META_TITLE,
  FINANCING_PAGE_PATH,
} from "@/lib/financing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: FINANCING_META_TITLE,
  description: FINANCING_META_DESCRIPTION,
  path: FINANCING_PAGE_PATH,
});

export default function FinancingPage() {
  return <FinancingPageContent />;
}
