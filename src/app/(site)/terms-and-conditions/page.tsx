import { LegalPage, legalMetadata } from "@/components/site/legal-page";

export const revalidate = 300;
export const generateMetadata = () => legalMetadata("terms-and-conditions");

export default function Page() {
  return <LegalPage slug="terms-and-conditions" />;
}
