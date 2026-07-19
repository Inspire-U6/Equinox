import { createClient } from "@/lib/supabase/server";
import type { AlertLevel } from "@/lib/ai-service";

export type Horse = {
  id: string;
  user_id: string;
  nom: string;
  race: string | null;
  age: number | null;
  proprietaire: string | null;
  photo_url: string | null;
  sensor_horse_id: string;
  dernier_niveau_notifie: AlertLevel;
  created_at: string;
};

export type HorseInput = {
  nom: string;
  race?: string | null;
  age?: number | null;
  proprietaire?: string | null;
  photo_url?: string | null;
  sensor_horse_id: string;
};

export async function getHorses(): Promise<Horse[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("horses")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

export async function getHorse(id: string): Promise<Horse | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("horses")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

export async function createHorse(userId: string, input: HorseInput): Promise<string> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("horses")
    .insert({ user_id: userId, ...input })
    .select("id")
    .single();

  if (error) throw new Error(error.message);
  return data.id as string;
}

export async function updateHorse(id: string, input: HorseInput): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("horses").update(input).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteHorse(id: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("horses").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export type Alerte = {
  id: string;
  horse_id: string;
  niveau: AlertLevel;
  message: string | null;
  canal: "email" | "sms" | "les_deux";
  envoye_at: string;
  accuse_reception: boolean;
};

export function parseHorseFormData(formData: FormData): HorseInput {
  const ageRaw = String(formData.get("age") ?? "").trim();
  return {
    nom: String(formData.get("nom") ?? "").trim(),
    race: String(formData.get("race") ?? "").trim() || null,
    age: ageRaw ? Number(ageRaw) : null,
    proprietaire: String(formData.get("proprietaire") ?? "").trim() || null,
    photo_url: String(formData.get("photo_url") ?? "").trim() || null,
    sensor_horse_id: String(formData.get("sensor_horse_id") ?? "").trim(),
  };
}

export function validateHorseInput(input: HorseInput): string | null {
  if (!input.nom) return "Le nom du cheval est requis.";
  if (!input.sensor_horse_id) return "L'identifiant capteur est requis.";
  if (input.age !== null && input.age !== undefined && (Number.isNaN(input.age) || input.age < 0)) {
    return "L'âge doit être un nombre positif.";
  }
  return null;
}

export async function getAlertesForHorse(horseId: string, limit = 20): Promise<Alerte[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("alertes")
    .select("*")
    .eq("horse_id", horseId)
    .order("envoye_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return data;
}
