import { createAdminClient } from "@/lib/supabase/admin";
import { getHorseStatusSafe, type AlertLevel } from "@/lib/ai-service";
import { sendAlertEmail, sendAlertSms } from "@/lib/notifications";

const NOTIFIABLE: AlertLevel[] = ["SURVEILLANCE", "ALERTE"];

export async function checkHorsesAndNotify(): Promise<{ checked: number; notified: number }> {
  const supabase = createAdminClient();

  const { data: horses, error } = await supabase
    .from("horses")
    .select("id, user_id, nom, sensor_horse_id, dernier_niveau_notifie");

  if (error) {
    console.error("[notify-job] échec récupération chevaux:", error.message);
    return { checked: 0, notified: 0 };
  }
  if (!horses || horses.length === 0) return { checked: 0, notified: 0 };

  let notified = 0;

  for (const horse of horses) {
    const result = await getHorseStatusSafe(horse.sensor_horse_id);
    if (!result.ok) continue;

    const { niveau } = result.status;
    if (niveau === horse.dernier_niveau_notifie) continue;

    if (!NOTIFIABLE.includes(niveau)) {
      if (horse.dernier_niveau_notifie !== "NORMAL") {
        await supabase.from("horses").update({ dernier_niveau_notifie: "NORMAL" }).eq("id", horse.id);
      }
      continue;
    }

    const [{ data: profil }, { data: userResult }] = await Promise.all([
      supabase.from("profils").select("telephone, notif_email, notif_sms").eq("id", horse.user_id).maybeSingle(),
      supabase.auth.admin.getUserById(horse.user_id),
    ]);

    const email = userResult?.user?.email;
    const message =
      niveau === "ALERTE"
        ? `${horse.nom} montre un comportement anormal pouvant indiquer une blessure ou des symptômes de colique.`
        : `${horse.nom} montre des signes qui méritent une surveillance rapprochée.`;

    let canalEmail = false;
    let canalSms = false;

    if (email && profil?.notif_email !== false) {
      try {
        await sendAlertEmail({ to: email, horseName: horse.nom, niveau });
        canalEmail = true;
      } catch (err) {
        console.error(`[notify-job] échec email pour ${horse.nom}:`, err);
      }
    }

    if (niveau === "ALERTE" && profil?.telephone && profil.notif_sms !== false) {
      try {
        await sendAlertSms({ to: profil.telephone, horseName: horse.nom });
        canalSms = true;
      } catch (err) {
        console.error(`[notify-job] échec SMS pour ${horse.nom}:`, err);
      }
    }

    if (canalEmail || canalSms) {
      const canal = canalEmail && canalSms ? "les_deux" : canalEmail ? "email" : "sms";
      await supabase.from("alertes").insert({ horse_id: horse.id, niveau, message, canal });
      await supabase.from("horses").update({ dernier_niveau_notifie: niveau }).eq("id", horse.id);
      notified += 1;
    }
  }

  return { checked: horses.length, notified };
}
