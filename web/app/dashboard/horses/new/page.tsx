"use client";

import { Box, Typography } from "@mui/material";
import HorseForm from "@/components/dashboard/HorseForm";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { createHorseAction } from "./actions";

export default function NewHorsePage() {
  const { t } = useLanguage();

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>
        {t("form.newTitle")}
      </Typography>
      <Typography sx={{ opacity: 0.7, mb: 4 }}>{t("form.newSubtitle")}</Typography>
      <HorseForm action={createHorseAction} submitLabel={t("form.submitNew")} />
    </Box>
  );
}
