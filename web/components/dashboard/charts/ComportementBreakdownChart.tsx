"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Box, Typography } from "@mui/material";
import type { Comportement, HistoriquePoint } from "@/lib/ai-service";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TranslationKey } from "@/lib/i18n/dictionary";

export default function ComportementBreakdownChart({ data }: { data: HistoriquePoint[] }) {
  const { t } = useLanguage();
  const counts = new Map<Comportement, number>();
  for (const point of data) {
    counts.set(point.comportement, (counts.get(point.comportement) ?? 0) + 1);
  }

  const rows = Array.from(counts.entries())
    .map(([comportement, count]) => ({ label: t(`comportement.${comportement}` as TranslationKey), count }))
    .sort((a, b) => b.count - a.count);

  if (rows.length === 0) {
    return (
      <Typography sx={{ opacity: 0.6, py: 4, textAlign: "center" }}>
        {t("detail.noBehaviorData")}
      </Typography>
    );
  }

  return (
    <Box sx={{ width: "100%", height: Math.max(180, rows.length * 44) }}>
      <ResponsiveContainer>
        <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 24, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#25201A14" horizontal={false} />
          <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12, fill: "#251F1A99" }} axisLine={false} tickLine={false} />
          <YAxis
            type="category"
            dataKey="label"
            tick={{ fontSize: 13, fill: "#251F1A" }}
            axisLine={false}
            tickLine={false}
            width={80}
          />
          <Tooltip contentStyle={{ borderRadius: 12, borderColor: "#7A4B2E33" }} />
          <Bar dataKey="count" fill="#7A4B2E" radius={[0, 4, 4, 0]} barSize={20} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
}
