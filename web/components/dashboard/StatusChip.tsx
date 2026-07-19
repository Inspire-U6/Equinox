"use client";

import { Chip } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlined";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlined";
import type { AlertLevel } from "@/lib/ai-service";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TranslationKey } from "@/lib/i18n/dictionary";

export type DisplayLevel = AlertLevel | "INCONNU";

const CONFIG: Record<DisplayLevel, { labelKey: TranslationKey; bg: string; fg: string; icon: typeof CheckCircleOutlineIcon }> = {
  NORMAL: { labelKey: "status.NORMAL", bg: "#EAF3DE", fg: "#3B6D11", icon: CheckCircleOutlineIcon },
  SURVEILLANCE: { labelKey: "status.SURVEILLANCE", bg: "#FAEEDA", fg: "#854F0B", icon: WarningAmberIcon },
  ALERTE: { labelKey: "status.ALERTE", bg: "#FCEBEB", fg: "#7A1F1F", icon: ErrorOutlineIcon },
  INCONNU: { labelKey: "status.INCONNU", bg: "#25201A14", fg: "#251F1A99", icon: HelpOutlineIcon },
};

export default function StatusChip({
  niveau,
  size = "medium",
}: {
  niveau: DisplayLevel;
  size?: "small" | "medium";
}) {
  const { t } = useLanguage();
  const { labelKey, bg, fg, icon: Icon } = CONFIG[niveau];
  return (
    <Chip
      icon={<Icon style={{ color: fg }} fontSize="small" />}
      label={t(labelKey)}
      size={size}
      sx={{ bgcolor: bg, color: fg, fontWeight: 700, "& .MuiChip-icon": { color: fg } }}
    />
  );
}
