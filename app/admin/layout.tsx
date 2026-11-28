import { Header } from "@/components/site-chrome";
import { requireAdmin } from "@/lib/supabase/server";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return <><Header role="admin" />{children}</>;
}
