"use client";

import Link from "next/link";
import { Avatar, Box, Card, Stack, Typography } from "@mui/material";
import StatusChip from "./StatusChip";
import DarijaAudioButton from "./DarijaAudioButton";
import type { HorseStatusResult } from "@/lib/ai-service";
import type { Horse } from "@/lib/horses";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TranslationKey } from "@/lib/i18n/dictionary";

export default function HorseCard({
  horse,
  result,
  emphasized = false,
}: {
  horse: Horse;
  result: HorseStatusResult;
  emphasized?: boolean;
}) {
  const { t } = useLanguage();
  const niveau = result.ok ? result.status.niveau : "INCONNU";
  const comportement =
    result.ok && result.status.comportement_actuel
      ? t(`comportement.${result.status.comportement_actuel}` as TranslationKey)
      : null;

  return (
    <Card
      component={Link}
      href={`/dashboard/horses/${horse.id}`}
      sx={{
        display: "block",
        p: 2.5,
        textDecoration: "none",
        color: "inherit",
        borderColor: emphasized ? "currentColor" : undefined,
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
        "&:hover": { transform: "translateY(-2px)", boxShadow: "0 8px 24px #251F1A14" },
      }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Avatar
          src={horse.photo_url ?? undefined}
          sx={{ width: 48, height: 48, bgcolor: "primary.main", fontSize: 24 }}
        >
          🐴
        </Avatar>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="subtitle1" noWrap sx={{ fontWeight: 700 }}>
            {horse.nom}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.65 }} noWrap>
            {[horse.race, horse.age ? `${horse.age} ans` : null].filter(Boolean).join(" · ") || "—"}
          </Typography>
        </Box>
      </Stack>

      <Stack direction="row" sx={{ mt: 2, alignItems: "center", justifyContent: "space-between" }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <StatusChip niveau={niveau} size="small" />
          {comportement && (
            <Typography variant="caption" sx={{ opacity: 0.6 }}>
              {comportement}
            </Typography>
          )}
        </Stack>
        <Box onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
          <DarijaAudioButton />
        </Box>
      </Stack>
      {!result.ok && (
        <Typography variant="caption" sx={{ display: "block", mt: 1, color: "text.secondary", opacity: 0.6 }}>
          {t("dashboard.aiUnavailable")}
        </Typography>
      )}
    </Card>
  );
}
