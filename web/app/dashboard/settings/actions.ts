"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { updateProfil } from "@/lib/profil";

export type SettingsState = { error?: string; success?: boolean } | undefined;

export async function updateSettingsAction(
  _prevState: SettingsState,
  formData: FormData,
): Promise<SettingsState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Session expirée, reconnectez-vous." };

  const nom = String(formData.get("nom") ?? "").trim();
  const telephone = String(formData.get("telephone") ?? "").trim();
  const notifEmail = formData.get("notif_email") === "on";
  const notifSms = formData.get("notif_sms") === "on";

  const { error: authError } = await supabase.auth.updateUser({ data: { full_name: nom } });
  if (authError) return { error: authError.message };

  try {
    await updateProfil(user.id, {
      telephone: telephone || null,
      notif_email: notifEmail,
      notif_sms: notifSms,
    });
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Erreur lors de la mise à jour." };
  }

  revalidatePath("/dashboard/settings");
  return { success: true };
}
