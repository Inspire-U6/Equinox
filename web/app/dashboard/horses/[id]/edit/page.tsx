import { notFound } from "next/navigation";
import { getHorse } from "@/lib/horses";
import EditHorseClient from "@/components/dashboard/EditHorseClient";
import { updateHorseAction } from "../actions";

export default async function EditHorsePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const horse = await getHorse(id);
  if (!horse) notFound();

  return <EditHorseClient horse={horse} action={updateHorseAction.bind(null, horse.id)} />;
}
