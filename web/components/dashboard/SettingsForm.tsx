"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  FormControlLabel,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { updateSettingsAction } from "@/app/dashboard/settings/actions";
import { useLanguage } from "@/lib/i18n/LanguageContext";

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLanguage();
  return (
    <Button type="submit" variant="contained" disabled={pending} sx={{ alignSelf: "flex-start" }}>
      {pending ? t("form.saving") : t("settings.save")}
    </Button>
  );
}

export default function SettingsForm({
  email,
  nom,
  telephone,
  notifEmail,
  notifSms,
}: {
  email: string;
  nom: string;
  telephone: string;
  notifEmail: boolean;
  notifSms: boolean;
}) {
  const [state, formAction] = useActionState(updateSettingsAction, undefined);
  const { t } = useLanguage();

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>
        {t("settings.title")}
      </Typography>
      <Typography sx={{ opacity: 0.7, mb: 4 }}>{t("settings.subtitle")}</Typography>

      <Box component="form" action={formAction}>
        <Stack spacing={3} sx={{ maxWidth: 480 }}>
          <Card sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 700 }}>
              {t("settings.profile")}
            </Typography>
            <Stack spacing={2.5}>
              <TextField label={t("settings.email")} value={email} disabled fullWidth />
              <TextField name="nom" label={t("settings.fullName")} defaultValue={nom} fullWidth />
              <TextField
                name="telephone"
                label={t("settings.phone")}
                type="tel"
                defaultValue={telephone}
                placeholder="+212 6 12 34 56 78"
                fullWidth
              />
            </Stack>
          </Card>

          <Card sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>
              {t("settings.notifications")}
            </Typography>
            <Stack>
              <FormControlLabel
                control={<Switch name="notif_email" defaultChecked={notifEmail} />}
                label={t("settings.notifEmail")}
              />
              <FormControlLabel
                control={<Switch name="notif_sms" defaultChecked={notifSms} />}
                label={t("settings.notifSms")}
              />
            </Stack>
          </Card>

          {state?.error && <Alert severity="error">{state.error}</Alert>}
          {state?.success && <Alert severity="success">{t("settings.saved")}</Alert>}

          <SubmitButton />
        </Stack>
      </Box>
    </Box>
  );
}
