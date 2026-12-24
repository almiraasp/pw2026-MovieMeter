import { requireAdmin } from "@/lib/auth-helper";
import AdminShell from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin | MOVIEMETER",
  description: "Panel admin untuk mengelola film dan genre MOVIEMETER.",
};

export default async function AdminLayout({ children }) {
  await requireAdmin();

  return <AdminShell>{children}</AdminShell>;
}
