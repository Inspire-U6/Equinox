"use client";

import Link from "next/link";
import { Box, Button, Card, Grid, Stack, Typography } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import type { Alerte, Horse } from "@/lib/horses";
import type { Comportement, HistoriquePoint } from "@/lib/ai-service";
import type { DisplayLevel } from "@/components/dashboard/StatusChip";
import StatusChip from "@/components/dashboard/StatusChip";
import DeleteHorseButton from "@/components/dashboard/DeleteHorseButton";
import DarijaAudioButton from "@/components/dashboard/DarijaAudioButton";
import AnomalyScoreChart from "@/components/dashboard/charts/AnomalyScoreChart";
import ComportementBreakdownChart from "@/components/dashboard/charts/ComportementBreakdownChart";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TranslationKey } from "@/lib/i18n/dictionary";

export default function HorseDetailClient({
  horse,
  niveau,
  comportementActuel,
  historique,
  alertes,
  statusOk,
  statusError,
  deleteAction,
}: {
  horse: Horse;
  niveau: DisplayLevel;
  comportementActuel: Comportement | null;
  historique: HistoriquePoint[];
  alertes: Alerte[];
  statusOk: boolean;
  statusError?: string;
  deleteAction: () => Promise<void>;
}) {
  const { t, lang } = useLanguage();
  const locale = lang === "ar" ? "ar" : "fr-FR";

  return (
    <Stack spacing={4}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ justifyContent: "space-between", alignItems: { sm: "flex-start" } }}
      >
        <Box>
          <Typography variant="h4">{horse.nom}</Typography>
          <Typography sx={{ opacity: 0.7, mt: 0.5 }}>
            {[horse.race, horse.age ? `${horse.age} ${lang === "ar" ? "سنوات" : "ans"}` : null, horse.proprietaire]
              .filter(Boolean)
              .join(" · ") || t("detail.noExtraInfo")}
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button
            variant="outlined"
            startIcon={<EditOutlinedIcon />}
            component={Link}
            href={`/dashboard/horses/${horse.id}/edit`}
          >
            {t("detail.modify")}
          </Button>
          <DeleteHorseButton action={deleteAction} />
        </Stack>
      </Stack>

      <Card sx={{ p: 3 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ justifyContent: "space-between", alignItems: { sm: "center" } }}
        >
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <StatusChip niveau={niveau} />
            {comportementActuel && (
              <Typography sx={{ opacity: 0.7 }}>
                {t("detail.currentBehavior")} {t(`comportement.${comportementActuel}` as TranslationKey)}
              </Typography>
            )}
          </Stack>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <DarijaAudioButton variant="button" />
            <Typography variant="body2" sx={{ opacity: 0.5 }}>
              {t("detail.sensorId")} {horse.sensor_horse_id}
            </Typography>
          </Stack>
        </Stack>
        {!statusOk && (
          <Typography variant="body2" sx={{ mt: 2, color: "text.secondary" }}>
            {t("dashboard.aiUnavailable")} ({statusError})
          </Typography>
        )}
      </Card>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ p: 3, height: "100%" }}>
            <Typography variant="h6" sx={{ mb: 1 }}>
              {t("detail.anomalyScoreTitle")}
            </Typography>
            <AnomalyScoreChart data={historique} />
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ p: 3, height: "100%" }}>
            <Typography variant="h6" sx={{ mb: 1 }}>
              {t("detail.behaviorBreakdownTitle")}
            </Typography>
            <ComportementBreakdownChart data={historique} />
          </Card>
        </Grid>
      </Grid>

      <Card sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          {t("detail.alertsHistoryTitle")}
        </Typography>
        {alertes.length === 0 ? (
          <Typography sx={{ opacity: 0.6 }}>{t("detail.noAlerts")}</Typography>
        ) : (
          <Stack spacing={1.5} divider={<Box sx={{ borderBottom: "1px solid #7A4B2E1F" }} />}>
            {alertes.map((alerte) => (
              <Stack
                key={alerte.id}
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{ justifyContent: "space-between" }}
              >
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                  <StatusChip niveau={alerte.niveau} size="small" />
                  <Typography variant="body2">{alerte.message ?? "—"}</Typography>
                </Stack>
                <Typography variant="caption" sx={{ opacity: 0.55, whiteSpace: "nowrap" }}>
                  {new Date(alerte.envoye_at).toLocaleString(locale)} · {alerte.canal}
                </Typography>
              </Stack>
            ))}
          </Stack>
        )}
      </Card>
    </Stack>
  );
}
