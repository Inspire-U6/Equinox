"use client";

import { Box, Typography } from "@mui/material";
import type { Horse } from "@/lib/horses";
import HorseForm, { type HorseFormState } from "@/components/dashboard/HorseForm";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function EditHorseClient({
  horse,
  action,
}: {
  horse: Horse;
  action: (state: HorseFormState, formData: FormData) => Promise<HorseFormState>;
}) {
  const { t } = useLanguage();

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>
        {t("detail.modify")} {horse.nom}
      </Typography>
      <Typography sx={{ opacity: 0.7, mb: 4 }}>{t("form.editSubtitle")}</Typography>
      <HorseForm action={action} horse={horse} submitLabel={t("form.submitEdit")} />
    </Box>
  );
}
