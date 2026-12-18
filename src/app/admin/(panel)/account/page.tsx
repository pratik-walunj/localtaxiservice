import { ActionForm } from "@/components/admin/action-form";
import { btn, input, label, PageHeader, Panel, Table } from "@/components/admin/ui";
import { changePasswordAction, createAdminUserAction, logoutAction, setAdminActiveAction } from "@/app/actions/auth";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDateTime } from "@/lib/format";

export const metadata = { title: "Account" };

export default async function AccountPage() {
  const admin = await requireAdmin();
  const isOwner = admin.role === "OWNER";
  const users = isOwner ? await prisma.adminUser.findMany({ orderBy: [{ isActive: "desc" }, { createdAt: "asc" }], select: { id: true, name: true, email: true, role: true, isActive: true, lastLoginAt: true } }) : [];
  return (
    <>
      <PageHeader title="Your account" description={`${admin.name} · ${admin.email}`} actions={<form action={logoutAction}><button className={btn.outline}>Sign out</button></form>} />
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,26rem)_1fr]">
        <Panel title="Change password">
          <ActionForm action={changePasswordAction} submitLabel="Update password">
            <div><label htmlFor="current" className={label}>Current password</label><input id="current" name="current" type="password" autoComplete="current-password" required className={input} /></div>
            <div><label htmlFor="next" className={label}>New password (min. 10 characters)</label><input id="next" name="next" type="password" autoComplete="new-password" minLength={10} required className={input} /></div>
            <div><label htmlFor="confirm" className={label}>Confirm new password</label><input id="confirm" name="confirm" type="password" autoComplete="new-password" required className={input} /></div>
          </ActionForm>
        </Panel>

        {isOwner && (
          <div className="space-y-5">
            <Table>
              <thead><tr><th>Team member</th><th>Role</th><th>Last sign-in</th><th>Status</th><th /></tr></thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td><span className="font-semibold text-forest">{u.name}</span><span className="block text-xs text-grey">{u.email}</span></td>
                    <td>{u.role === "OWNER" ? "Owner" : "Staff"}</td>
                    <td className="text-grey">{u.lastLoginAt ? formatDateTime(u.lastLoginAt) : "Never"}</td>
                    <td>{u.isActive ? <span className="text-emerald-700">Active</span> : <span className="text-grey">Deactivated</span>}</td>
                    <td className="text-right">
                      {u.id !== admin.id && (
                        <form action={setAdminActiveAction.bind(null, u.id, !u.isActive)}>
                          <button className={u.isActive ? btn.danger : btn.outline}>{u.isActive ? "Deactivate" : "Reactivate"}</button>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Panel title="Add a team member">
              <ActionForm action={createAdminUserAction} submitLabel="Create account">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div><label htmlFor="u-name" className={label}>Name</label><input id="u-name" name="name" required className={input} /></div>
                  <div><label htmlFor="u-email" className={label}>Email</label><input id="u-email" name="email" type="email" required autoComplete="off" className={input} /></div>
                  <div><label htmlFor="u-role" className={label}>Role</label><select id="u-role" name="role" defaultValue="STAFF" className={input}><option value="STAFF">Staff (enquiries, bookings, content)</option><option value="OWNER">Owner (also manages team)</option></select></div>
                  <div><label htmlFor="u-pass" className={label}>Temporary password (min. 10)</label><input id="u-pass" name="password" type="text" minLength={10} required autoComplete="off" className={input} /></div>
                </div>
              </ActionForm>
            </Panel>
          </div>
        )}
      </div>
    </>
  );
}
