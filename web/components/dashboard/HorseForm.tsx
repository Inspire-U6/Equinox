"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Alert, Box, Button, Stack, TextField } from "@mui/material";
import type { Horse } from "@/lib/horses";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export type HorseFormState = { error?: string } | undefined;

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  const { t } = useLanguage();
  return (
    <Button type="submit" variant="contained" disabled={pending} sx={{ alignSelf: "flex-start" }}>
      {pending ? t("form.saving") : label}
    </Button>
  );
}

export default function HorseForm({
  action,
  horse,
  submitLabel,
}: {
  action: (state: HorseFormState, formData: FormData) => Promise<HorseFormState>;
  horse?: Horse;
  submitLabel: string;
}) {
  const [state, formAction] = useActionState(action, undefined);
  const { t } = useLanguage();

  return (
    <Box component="form" action={formAction}>
      <Stack spacing={2.5} sx={{ maxWidth: 480 }}>
        <TextField
          name="nom"
          label={t("form.name")}
          required
          defaultValue={horse?.nom}
          placeholder="Jument Amira"
        />
        <TextField name="race" label={t("form.breed")} defaultValue={horse?.race ?? ""} placeholder="Barbe, Arabe…" />
        <TextField
          name="age"
          label={t("form.age")}
          type="number"
          slotProps={{ htmlInput: { min: 0, max: 60 } }}
          defaultValue={horse?.age ?? ""}
        />
        <TextField name="proprietaire" label={t("form.owner")} defaultValue={horse?.proprietaire ?? ""} />
        <TextField
          name="photo_url"
          label={t("form.photoUrl")}
          defaultValue={horse?.photo_url ?? ""}
          placeholder="https://…"
        />
        <TextField
          name="sensor_horse_id"
          label={t("form.sensorId")}
          required
          defaultValue={horse?.sensor_horse_id}
          placeholder="horse_1"
          helperText={t("form.sensorHelp")}
        />

        {state?.error && <Alert severity="error">{state.error}</Alert>}

        <SubmitButton label={submitLabel} />
      </Stack>
    </Box>
  );
}
