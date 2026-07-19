import { createClient } from "@/lib/supabase/server";

export type Profil = {
  id: string;
  telephone: string | null;
  notif_email: boolean;
  notif_sms: boolean;
};

export async function getProfil(userId: string): Promise<Profil | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profils")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateProfil(
  userId: string,
  input: Partial<Pick<Profil, "telephone" | "notif_email" | "notif_sms">>,
): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("profils").update(input).eq("id", userId);
  if (error) throw new Error(error.message);
}
