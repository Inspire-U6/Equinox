"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { deleteHorse, parseHorseFormData, updateHorse, validateHorseInput } from "@/lib/horses";
import type { HorseFormState } from "@/components/dashboard/HorseForm";

export async function updateHorseAction(
  id: string,
  _prevState: HorseFormState,
  formData: FormData,
): Promise<HorseFormState> {
  const input = parseHorseFormData(formData);
  const validationError = validateHorseInput(input);
  if (validationError) return { error: validationError };

  try {
    await updateHorse(id, input);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Erreur lors de la mise à jour." };
  }

  revalidatePath(`/dashboard/horses/${id}`);
  redirect(`/dashboard/horses/${id}`);
}

export async function deleteHorseAction(id: string): Promise<void> {
  await deleteHorse(id);
  revalidatePath("/dashboard");
  redirect("/dashboard");
}
