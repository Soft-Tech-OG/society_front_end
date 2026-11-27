import { Box, Paper, Typography } from "@mui/material";
import { TrendingDown, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
  color: string;
  background: string;
}

function StatCard({
  title,
  value,
  subtitle,
  change,
  positive,
  icon: Icon,
  color,
  background,
}: StatCardProps) {
  const TrendIcon = positive ? TrendingUp : TrendingDown;

  return (
    <Paper variant="outlined" sx={{ p: 2.5, height: "100%" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          sx={{ fontSize: 13, color: "text.secondary", fontWeight: 500 }}
        >
          {title}
        </Typography>

        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: 2,
            display: "grid",
            placeItems: "center",
            bgcolor: background,
            color,
          }}
        >
          <Icon size={19} />
        </Box>
      </Box>

      <Typography variant="h5" sx={{ mt: 2, fontWeight: 700 }}>
        {value}
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 0.7, mt: 1 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.3,
            color: positive ? "success.main" : "error.main",
          }}
        >
          <TrendIcon size={14} />
          <Typography sx={{ fontSize: 11, fontWeight: 600 }}>
            {change}
          </Typography>
        </Box>

        <Typography sx={{ fontSize: 11 }} color="text.secondary">
          {subtitle}
        </Typography>
      </Box>
    </Paper>
  );
}

export default StatCard;
