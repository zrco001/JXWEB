import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <AdminShell email={admin.email}>
      {children}
    </AdminShell>
  );
}
