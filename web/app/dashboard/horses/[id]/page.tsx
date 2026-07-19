import { notFound } from "next/navigation";
import { getAlertesForHorse, getHorse } from "@/lib/horses";
import { getHorseStatusSafe } from "@/lib/ai-service";
import HorseDetailClient from "@/components/dashboard/HorseDetailClient";
import { deleteHorseAction } from "./actions";

export default async function HorseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const horse = await getHorse(id);
  if (!horse) notFound();

  const [statusResult, alertes] = await Promise.all([
    getHorseStatusSafe(horse.sensor_horse_id),
    getAlertesForHorse(horse.id),
  ]);

  const niveau = statusResult.ok ? statusResult.status.niveau : ("INCONNU" as const);
  const comportementActuel = statusResult.ok ? statusResult.status.comportement_actuel : null;
  const historique = statusResult.ok ? statusResult.status.historique : [];

  return (
    <HorseDetailClient
      horse={horse}
      niveau={niveau}
      comportementActuel={comportementActuel}
      historique={historique}
      alertes={alertes}
      statusOk={statusResult.ok}
      statusError={statusResult.ok ? undefined : statusResult.error}
      deleteAction={deleteHorseAction.bind(null, horse.id)}
    />
  );
}
