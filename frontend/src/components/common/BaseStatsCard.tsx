import {
  Avatar,
  Box,
  LinearProgress,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import TrendingDownRoundedIcon from "@mui/icons-material/TrendingDownRounded";

type BaseStatsCardProps = {
  title: string;
  value: string | number;
  detail?: string;
  icon: React.ReactNode;
  color?: string;
  trend?: string;
  progress?: number;
  footer?: string;
  sx?: SxProps<Theme>;
  onClick?: () => void;
};

export default function BaseStatsCard({
  title,
  value,
  detail,
  icon,
  color,
  trend,
  progress,
  footer,
  sx,
  onClick,
}: BaseStatsCardProps) {
  const theme = useTheme();

  const accent = color ?? theme.palette.primary.main;

  const isPositive =
    trend !== undefined && !trend.trim().startsWith("-");

  return (
    <Paper
      elevation={0}
      onClick={onClick}
      sx={{
        p: 3,
        height: "100%",
        borderRadius: 6,
        cursor: onClick ? "pointer" : "default",

        background:
          "linear-gradient(180deg,#FFFFFF 0%,#FAFBFD 100%)",

        border: "1px solid #E7EBF3",

        boxShadow: "0 12px 30px rgba(15,23,42,.06)",

        transition: "all .30s ease",

        "&:hover": {
          transform: "translateY(-8px)",
          borderColor: `${accent}40`,
          boxShadow: "0 24px 50px rgba(91,33,182,.12)",
        },

        ...sx,
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
      >
        <Avatar
          sx={{
            width: 64,
            height: 64,
            borderRadius: 4,

            background: `linear-gradient(135deg,${accent}22 0%,${accent}10 100%)`,

            color: accent,

            border: `1px solid ${accent}30`,

            "& svg": {
              fontSize: 30,
            },
          }}
        >
          {icon}
        </Avatar>

        {trend && (
          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
            sx={{
              color: isPositive
                ? "success.main"
                : "error.main",
            }}
          >
            {isPositive ? (
              <TrendingUpRoundedIcon fontSize="small" />
            ) : (
              <TrendingDownRoundedIcon fontSize="small" />
            )}

            <Typography
              variant="caption"
              fontWeight={700}
            >
              {trend}
            </Typography>
          </Stack>
        )}
      </Stack>

      <Box mt={3}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontWeight: 600,
            letterSpacing: ".3px",
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="h4"
          sx={{
            mt: 1,
            fontWeight: 800,
            fontSize: 34,
            lineHeight: 1.1,
            letterSpacing: -0.8,
            color: "#0F172A",
          }}
        >
          {value}
        </Typography>

        {detail && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 1,
            }}
          >
            {detail}
          </Typography>
        )}

        {typeof progress === "number" && (
          <Box sx={{ mt: 3 }}>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 10,
                borderRadius: 99,
                bgcolor: "#EEF2F7",

                "& .MuiLinearProgress-bar": {
                  borderRadius: 99,
                  background: `linear-gradient(90deg,${accent},#F97316)`,
                },
              }}
            />

            <Stack
              direction="row"
              justifyContent="space-between"
              sx={{ mt: 1 }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={700}
              >
                {progress}%
              </Typography>

              {footer && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontWeight={600}
                >
                  {footer}
                </Typography>
              )}
            </Stack>
          </Box>
        )}
      </Box>
    </Paper>
  );
}