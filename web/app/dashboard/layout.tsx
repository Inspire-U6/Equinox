import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";
import ThemeRegistry from "@/lib/mui/ThemeRegistry";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import DashboardShell from "@/components/dashboard/DashboardShell";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <ThemeRegistry>
      <LanguageProvider>
        <DashboardShell userEmail={user?.email ?? ""}>{children}</DashboardShell>
      </LanguageProvider>
    </ThemeRegistry>
  );
}
