"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Box, Stack, Typography } from "@mui/material";
import type { AlertLevel, HistoriquePoint } from "@/lib/ai-service";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TranslationKey } from "@/lib/i18n/dictionary";

const STATUS_COLOR: Record<AlertLevel, string> = {
  NORMAL: "#3B6D11",
  SURVEILLANCE: "#854F0B",
  ALERTE: "#7A1F1F",
};

const SURFACE = "#F7F3EC";

function StatusDot(props: { cx?: number; cy?: number; payload?: HistoriquePoint }) {
  const { cx, cy, payload } = props;
  if (cx === undefined || cy === undefined || !payload) return null;
  return (
    <circle cx={cx} cy={cy} r={4} fill={STATUS_COLOR[payload.niveau]} stroke={SURFACE} strokeWidth={2} />
  );
}

function formatTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

export default function AnomalyScoreChart({ data }: { data: HistoriquePoint[] }) {
  const { t } = useLanguage();

  if (data.length === 0) {
    return (
      <Typography sx={{ opacity: 0.6, py: 4, textAlign: "center" }}>
        {t("detail.noHistoryData")}
      </Typography>
    );
  }

  return (
    <Box>
      <Box sx={{ width: "100%", height: 260 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#25201A14" vertical={false} />
            <XAxis
              dataKey="timestamp"
              tickFormatter={formatTime}
              tick={{ fontSize: 12, fill: "#251F1A99" }}
              axisLine={{ stroke: "#25201A29" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#251F1A99" }}
              axisLine={false}
              tickLine={false}
              width={32}
            />
            <Tooltip
              formatter={(value) => (typeof value === "number" ? value.toFixed(2) : String(value))}
              labelFormatter={(label) => formatTime(String(label))}
              contentStyle={{ borderRadius: 12, borderColor: "#7A4B2E33" }}
            />
            <Line
              type="monotone"
              dataKey="score_anomalie"
              stroke="#7A4B2E"
              strokeWidth={2}
              dot={<StatusDot />}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
      <Stack direction="row" spacing={2.5} sx={{ mt: 1, justifyContent: "center" }}>
        {(Object.keys(STATUS_COLOR) as AlertLevel[]).map((level) => (
          <Stack key={level} direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: STATUS_COLOR[level],
              }}
            />
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {t(`status.${level}` as TranslationKey)}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
