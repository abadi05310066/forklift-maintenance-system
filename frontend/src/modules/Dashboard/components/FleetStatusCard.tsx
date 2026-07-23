import {
  Box,
  Chip,
  Divider,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

import DirectionsCarFilledRoundedIcon from "@mui/icons-material/DirectionsCarFilledRounded";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import SectionCard from "../../../components/common/SectionCard";

import type { AppLanguage } from "../../../theme/theme";

type FleetStatusCardProps = {
  language: AppLanguage;
  working: number;
  maintenance: number;
  stopped: number;
};

export default function FleetStatusCard({
  language,
  working,
  maintenance,
  stopped,
}: FleetStatusCardProps) {
  const theme = useTheme();

  const total =
    working +
    maintenance +
    stopped;

  const readiness =
    total === 0
      ? 0
      : Math.round(
          (working / total) * 100
        );

  const data = [
    {
      name:
        language === "en"
          ? "Working"
          : "تعمل",
      value: working,
      color: "#22C55E",
    },
    {
      name:
        language === "en"
          ? "Maintenance"
          : "صيانة",
      value: maintenance,
      color: "#F59E0B",
    },
    {
      name:
        language === "en"
          ? "Stopped"
          : "متوقفة",
      value: stopped,
      color: "#EF4444",
    },
  ];

  return (
    <SectionCard
      title={
        language === "en"
          ? "Fleet Status"
          : "حالة الأسطول"
      }
      subtitle={
        language === "en"
          ? "Current operational status"
          : "الحالة التشغيلية الحالية"
      }
    >
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }}
        spacing={4}
        alignItems="center"
      >
        <Box
          sx={{
            width: 270,
            height: 270,
            position: "relative",
          }}
        >
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={data}
                innerRadius={80}
                outerRadius={105}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h3"
              fontWeight={700}
            >
              {readiness}%
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {language === "en"
                ? "Fleet Ready"
                : "جاهزية الأسطول"}
            </Typography>
          </Box>
        </Box>

        <Stack
  spacing={2}
  flex={1}
  width="100%"
>          {data.map((item) => (
            <Box
              key={item.name}
              sx={{
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 3,
                p: 2,
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >
                  <Box
                    sx={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      bgcolor: item.color,
                    }}
                  />

                  <Typography fontWeight={600}>
                    {item.name}
                  </Typography>
                </Stack>

                <Chip
                  icon={
                    <DirectionsCarFilledRoundedIcon />
                  }
                  label={item.value}
                  sx={{
                    bgcolor: `${item.color}15`,
                    color: item.color,
                    fontWeight: 700,
                  }}
                />
              </Stack>
            </Box>
          ))}

          <Divider />

          <Stack
            direction="row"
            justifyContent="space-between"
          >
            <Typography
              color="text.secondary"
            >
              {language === "en"
                ? "Total Forklifts"
                : "إجمالي الرافعات"}
            </Typography>

            <Typography fontWeight={700}>
              {total}
            </Typography>
          </Stack>

          <Stack
            direction="row"
            justifyContent="space-between"
          >
            <Typography
              color="text.secondary"
            >
              {language === "en"
                ? "Operational Readiness"
                : "الجاهزية التشغيلية"}
            </Typography>

            <Typography
              fontWeight={700}
              color={
                readiness >= 80
                  ? "success.main"
                  : readiness >= 50
                  ? "warning.main"
                  : "error.main"
              }
            >
              {readiness}%
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </SectionCard>
  );
}