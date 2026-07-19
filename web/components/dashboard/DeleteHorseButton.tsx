"use client";

import { useTransition } from "react";
import { Button } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function DeleteHorseButton({ action }: { action: () => Promise<void> }) {
  const [pending, startTransition] = useTransition();
  const { t } = useLanguage();

  return (
    <Button
      color="error"
      variant="outlined"
      startIcon={<DeleteOutlineIcon />}
      disabled={pending}
      onClick={() => {
        if (window.confirm(t("detail.deleteConfirm"))) {
          startTransition(() => action());
        }
      }}
    >
      {pending ? t("detail.deleting") : t("detail.delete")}
    </Button>
  );
}
