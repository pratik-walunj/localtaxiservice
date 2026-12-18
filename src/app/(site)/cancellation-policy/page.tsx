import { LegalPage, legalMetadata } from "@/components/site/legal-page";

export const revalidate = 300;
export const generateMetadata = () => legalMetadata("cancellation-policy");

export default function Page() {
  return <LegalPage slug="cancellation-policy" />;
}
