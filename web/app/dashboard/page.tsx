import { getHorses } from "@/lib/horses";
import { getHorseStatusSafe } from "@/lib/ai-service";
import DashboardOverviewClient from "@/components/dashboard/DashboardOverviewClient";

export default async function DashboardPage() {
  const horses = await getHorses();
  const entries = await Promise.all(
    horses.map(async (horse) => ({
      horse,
      result: await getHorseStatusSafe(horse.sensor_horse_id),
    })),
  );

  return <DashboardOverviewClient entries={entries} />;
}
