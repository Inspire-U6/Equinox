import { Card, Typography } from "@mui/material";

type Variant = "neutral" | "success" | "warning" | "error";

const VARIANT_STYLES: Record<Variant, { fg: string; bg: string }> = {
  neutral: { fg: "#3D2B1F", bg: "#FFFFFF" },
  success: { fg: "#3B6D11", bg: "#EAF3DE" },
  warning: { fg: "#854F0B", bg: "#FAEEDA" },
  error: { fg: "#7A1F1F", bg: "#FCEBEB" },
};

export default function StatTile({
  label,
  value,
  variant = "neutral",
}: {
  label: string;
  value: number;
  variant?: Variant;
}) {
  const { fg, bg } = VARIANT_STYLES[variant];
  return (
    <Card sx={{ bgcolor: bg, p: 3, height: "100%" }}>
      <Typography variant="body2" sx={{ color: fg, opacity: 0.85, fontWeight: 600 }}>
        {label}
      </Typography>
      <Typography
        sx={{
          color: fg,
          fontSize: 40,
          fontWeight: 700,
          fontFamily: "var(--font-public-sans), sans-serif",
          lineHeight: 1.15,
          mt: 0.5,
        }}
      >
        {value}
      </Typography>
    </Card>
  );
}
