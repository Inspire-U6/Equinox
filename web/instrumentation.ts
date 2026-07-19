export async function register() {
  if (process.env.NEXT_RUNTIME === "edge") return;

  const { checkHorsesAndNotify } = await import("@/lib/notify-job");
  const intervalMs = Number(process.env.NOTIFICATION_POLL_INTERVAL_MS ?? 45000);

  const tick = async () => {
    try {
      const { checked, notified } = await checkHorsesAndNotify();
      if (notified > 0) {
        console.log(`[notify-job] ${notified}/${checked} cheval(aux) notifié(s)`);
      }
    } catch (err) {
      console.error("[notify-job] échec du cycle de vérification:", err);
    }
  };

  setInterval(tick, intervalMs);
  void tick();
}
