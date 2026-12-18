import { LegalPage, legalMetadata } from "@/components/site/legal-page";

export const revalidate = 300;
export const generateMetadata = () => legalMetadata("privacy-policy");

export default function Page() {
  return <LegalPage slug="privacy-policy" />;
}
