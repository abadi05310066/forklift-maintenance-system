import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Box,
  Typography,
} from "@mui/material";

import type { AppLanguage } from "../../../theme/theme";
import type { WorkOrder } from "../../WorkOrders/types/workOrder";

type MaintenanceCostChartProps = {
  language: AppLanguage;
  workOrders: WorkOrder[];
};

const arMonths = [
  "ينا",
  "فبر",
  "مار",
  "أبر",
  "ماي",
  "يون",
  "يول",
  "أغس",
  "سبت",
  "أكت",
  "نوف",
  "ديس",
];

const enMonths = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function MaintenanceCostChart({
  language,
  workOrders = [],
}: MaintenanceCostChartProps) {
  const monthlyCosts = new Array(12).fill(0);

  (workOrders ?? []).forEach((order) => {
    if (!order.openedAt) return;

    const month = new Date(order.openedAt).getMonth();

    if (!Number.isNaN(month)) {
      monthlyCosts[month] += order.actualCost;
    }
  });

  const chartData = monthlyCosts.map((cost, index) => ({
    month:
      language === "ar"
        ? arMonths[index]
        : enMonths[index],
    cost,
  }));
if (workOrders.length === 0) {
  return (
    <Box
      height={320}
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
    >
      <Typography
        variant="h6"
        color="text.secondary"
      >
        {language === "en"
          ? "No maintenance data"
          : "لا توجد بيانات صيانة"}
      </Typography>

      <Typography
        variant="body2"
        color="text.disabled"
      >
        {language === "en"
          ? "Maintenance costs will appear here."
          : "ستظهر تكاليف الصيانة هنا بعد إضافة أوامر العمل."}
      </Typography>
    </Box>
  );
}
  return (
    <ResponsiveContainer
      width="100%"
      height={320}
    >
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="cost"
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 7 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}