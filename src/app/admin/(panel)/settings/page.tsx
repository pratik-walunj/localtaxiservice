import { ResourceForm } from "@/components/admin/resource-form";
import { PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { RESOURCES } from "@/lib/admin/resources";
import { toFormValues } from "@/lib/admin/engine";

export const metadata = { title: "Website settings" };

export default async function SettingsPage() {
  await requireAdmin();
  const def = RESOURCES.settings;
  const row = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  return (
    <>
      <PageHeader title="Website settings" description="Contact details, homepage content, Nepal section, social links and default SEO. Changes appear on the website immediately." />
      <ResourceForm resourceKey="settings" id="default" fields={def.fields} values={toFormValues(def.fields, row as Record<string, unknown> | null)} relationOptions={{}} canDelete={false} />
    </>
  );
}
