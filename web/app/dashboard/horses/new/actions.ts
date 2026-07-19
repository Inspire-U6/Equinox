"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createHorse, parseHorseFormData, validateHorseInput } from "@/lib/horses";
import type { HorseFormState } from "@/components/dashboard/HorseForm";

export async function createHorseAction(
  _prevState: HorseFormState,
  formData: FormData,
): Promise<HorseFormState> {
  const input = parseHorseFormData(formData);
  const validationError = validateHorseInput(input);
  if (validationError) return { error: validationError };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Session expirée, reconnectez-vous." };

  let horseId: string;
  try {
    horseId = await createHorse(user.id, input);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Erreur lors de la création." };
  }

  redirect(`/dashboard/horses/${horseId}`);
}
