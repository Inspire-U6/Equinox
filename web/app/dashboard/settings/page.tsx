import { createClient } from "@/lib/supabase/server";
import { getProfil } from "@/lib/profil";
import SettingsForm from "@/components/dashboard/SettingsForm";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const profil = user ? await getProfil(user.id) : null;

  return (
    <SettingsForm
      email={user?.email ?? ""}
      nom={typeof user?.user_metadata?.full_name === "string" ? user.user_metadata.full_name : ""}
      telephone={profil?.telephone ?? ""}
      notifEmail={profil?.notif_email ?? true}
      notifSms={profil?.notif_sms ?? true}
    />
  );
}
