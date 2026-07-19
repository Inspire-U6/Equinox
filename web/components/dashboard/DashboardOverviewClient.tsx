"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Box, Button, Card, Grid, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import type { HorseStatusResult } from "@/lib/ai-service";
import type { Horse } from "@/lib/horses";
import type { DisplayLevel } from "@/components/dashboard/StatusChip";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import StatTile from "@/components/dashboard/StatTile";
import HorseCard from "@/components/dashboard/HorseCard";

const SEVERITY_RANK: Record<DisplayLevel, number> = {
  ALERTE: 0,
  SURVEILLANCE: 1,
  INCONNU: 2,
  NORMAL: 3,
};

function niveauOf(result: HorseStatusResult): DisplayLevel {
  return result.ok ? result.status.niveau : "INCONNU";
}

export type DashboardEntry = { horse: Horse; result: HorseStatusResult };

export default function DashboardOverviewClient({ entries }: { entries: DashboardEntry[] }) {
  const { t } = useLanguage();

  const { counts, sorted, toWatch } = useMemo(() => {
    const counts = {
      total: entries.length,
      alerte: entries.filter((e) => niveauOf(e.result) === "ALERTE").length,
      surveillance: entries.filter((e) => niveauOf(e.result) === "SURVEILLANCE").length,
      sain: entries.filter((e) => niveauOf(e.result) === "NORMAL").length,
    };
    const sorted = [...entries].sort(
      (a, b) => SEVERITY_RANK[niveauOf(a.result)] - SEVERITY_RANK[niveauOf(b.result)],
    );
    const toWatch = sorted.filter((e) => {
      const n = niveauOf(e.result);
      return n === "ALERTE" || n === "SURVEILLANCE";
    });
    return { counts, sorted, toWatch };
  }, [entries]);

  return (
    <Stack spacing={4}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ justifyContent: "space-between", alignItems: { sm: "center" } }}
      >
        <Box>
          <Typography variant="h4">{t("dashboard.title")}</Typography>
          <Typography sx={{ opacity: 0.7, mt: 0.5 }}>{t("dashboard.subtitle")}</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} component={Link} href="/dashboard/horses/new">
          {t("nav.addHorse")}
        </Button>
      </Stack>

      <Grid container spacing={2}>
        <Grid size={{ xs: 6, md: 3 }}>
          <StatTile label={t("dashboard.statTotal")} value={counts.total} variant="neutral" />
        </Grid>
        <Grid size={{ xs: 6, md: 3 }}>
          <StatTile label={t("dashboard.statAlerte")} value={counts.alerte} variant="error" />
        </Grid>
        <Grid size={{ xs: 6, md: 3 }}>
          <StatTile label={t("dashboard.statSurveillance")} value={counts.surveillance} variant="warning" />
        </Grid>
        <Grid size={{ xs: 6, md: 3 }}>
          <StatTile label={t("dashboard.statSain")} value={counts.sain} variant="success" />
        </Grid>
      </Grid>

      {toWatch.length > 0 && (
        <Box>
          <Stack direction="row" spacing={1} sx={{ mb: 1.5, alignItems: "center" }}>
            <WarningAmberIcon sx={{ color: "warning.main" }} />
            <Typography variant="h6">{t("dashboard.watchSection")}</Typography>
          </Stack>
          <Grid container spacing={2}>
            {toWatch.map(({ horse, result }) => (
              <Grid key={horse.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <HorseCard horse={horse} result={result} emphasized />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      <Box>
        <Typography variant="h6" sx={{ mb: 1.5 }}>
          {t("dashboard.allHorses")}
        </Typography>
        {entries.length === 0 ? (
          <Card sx={{ p: 5, textAlign: "center" }}>
            <Typography sx={{ opacity: 0.7 }}>{t("dashboard.empty")}</Typography>
            <Button sx={{ mt: 2 }} variant="contained" component={Link} href="/dashboard/horses/new">
              {t("dashboard.addFirst")}
            </Button>
          </Card>
        ) : (
          <Grid container spacing={2}>
            {sorted.map(({ horse, result }) => (
              <Grid key={horse.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <HorseCard horse={horse} result={result} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Stack>
  );
}
