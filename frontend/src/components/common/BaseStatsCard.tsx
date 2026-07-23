import {
  Avatar,
  Box,
  LinearProgress,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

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
}: BaseStatsCardProps) {
  const theme = useTheme();

  const accent = color || theme.palette.primary.main;

  const isPositive =
    trend !== undefined && !trend.trim().startsWith("-");

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        height: "100%",
        borderRadius: 5,
        border: `1px solid ${theme.palette.divider}`,
        background:
          "linear-gradient(180deg,#FFFFFF 0%,#FCFCFD 100%)",
        transition: "all .25s ease",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 20px 40px rgba(15,23,42,.08)",
        },
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
      >
        <Avatar
          sx={{
            width: 60,
            height: 60,
            bgcolor: `${accent}15`,
            color: accent,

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
                ? theme.palette.success.main
                : theme.palette.error.main,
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
        >
          {title}
        </Typography>

        <Typography
          variant="h3"
          sx={{
            mt: 1,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -0.5,
          }}
        >
          {value}
        </Typography>

        {detail && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 0.5,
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
                height: 8,
                borderRadius: 99,
                backgroundColor: "#EEF2F7",

                "& .MuiLinearProgress-bar": {
                  borderRadius: 99,
                  backgroundColor: accent,
                },
              }}
            />

            <Stack
              direction="row"
              justifyContent="space-between"
              sx={{
                mt: 1,
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
              >
                {progress}%
              </Typography>

              {footer && (
                <Typography
                  variant="caption"
                  color="text.secondary"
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