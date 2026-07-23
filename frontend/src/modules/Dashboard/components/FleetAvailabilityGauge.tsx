import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
} from "recharts";
import {
  Box,
  Typography,
} from "@mui/material";
import type { AppLanguage } from "../../../theme/theme";
import type { Forklift } from "../../Forklifts/types/forklift";

type FleetAvailabilityGaugeProps = {
  language: AppLanguage;
  forklifts: Forklift[];
};

export default function FleetAvailabilityGauge({
  language,
  forklifts,
}: FleetAvailabilityGaugeProps) {
  const total = forklifts.length;

  const working = forklifts.filter(
    (f) => f.status === "Working"
  ).length;

  const value =
    total > 0
      ? Math.round((working / total) * 100)
      : 0;

  const data = [
    {
      name:
        language === "en"
          ? "Availability"
          : "الجاهزية",
      value,
      fill:
        value >= 80
          ? "#22C55E"
          : value >= 60
          ? "#F59E0B"
          : "#EF4444",
    },
  ];
if (forklifts.length === 0) {
  return (
    <Box
      height={320}
      display="flex"
      justifyContent="center"
      alignItems="center"
      flexDirection="column"
    >
      <Typography variant="h6" color="text.secondary">
        {language === "en"
          ? "No forklifts found"
          : "لا توجد رافعات"}
      </Typography>

      <Typography variant="body2" color="text.disabled">
        {language === "en"
          ? "Fleet statistics will appear here."
          : "ستظهر إحصائيات الأسطول هنا بعد إضافة الرافعات."}
      </Typography>
    </Box>
  );
}
  return (
    <ResponsiveContainer
      width="100%"
      height={320}
    >
      <RadialBarChart
        data={data}
        innerRadius="70%"
        outerRadius="100%"
        startAngle={180}
        endAngle={0}
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          tick={false}
        />

        <RadialBar
          dataKey="value"
          cornerRadius={12}
          background
        />
      </RadialBarChart>
    </ResponsiveContainer>
  );
}