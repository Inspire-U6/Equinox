"use client";

import { useState } from "react";
import { Button, IconButton, Tooltip } from "@mui/material";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import GraphicEqIcon from "@mui/icons-material/GraphicEq";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/**
 * Bouton de prototype : suggère une lecture audio de l'alerte en darija.
 * Aucune synthèse vocale réelle n'est branchée — juste l'interaction visuelle
 * (icône + état "en cours" pendant quelques secondes) pour la démo.
 */
export default function DarijaAudioButton({
  variant = "icon",
}: {
  variant?: "icon" | "button";
}) {
  const [playing, setPlaying] = useState(false);
  const { t } = useLanguage();

  const trigger = () => {
    if (playing) return;
    setPlaying(true);
    setTimeout(() => setPlaying(false), 2200);
  };

  if (variant === "button") {
    return (
      <Button
        variant="outlined"
        startIcon={playing ? <GraphicEqIcon /> : <VolumeUpIcon />}
        onClick={trigger}
        disabled={playing}
      >
        {playing ? t("audio.playing") : t("audio.listen")}
      </Button>
    );
  }

  return (
    <Tooltip title={playing ? t("audio.playing") : t("audio.listen")}>
      <span>
        <IconButton
          size="small"
          onClick={trigger}
          disabled={playing}
          sx={{
            color: "primary.dark",
            bgcolor: playing ? "primary.main" : "transparent",
            "&:hover": { bgcolor: "primary.main", color: "primary.contrastText" },
            transition: "background-color 0.2s ease",
          }}
        >
          {playing ? <GraphicEqIcon fontSize="small" /> : <VolumeUpIcon fontSize="small" />}
        </IconButton>
      </span>
    </Tooltip>
  );
}
