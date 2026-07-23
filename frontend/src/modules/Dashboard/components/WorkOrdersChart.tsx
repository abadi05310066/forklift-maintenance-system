import {
  Bar,
  BarChart,
  CartesianGrid,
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

type WorkOrdersChartProps = {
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

export default function WorkOrdersChart({
  language,
  workOrders,
}: WorkOrdersChartProps) {
  const monthlyOrders = new Array(12).fill(0);

  workOrders.forEach((order) => {
    if (!order.openedAt) return;

    const month = new Date(order.openedAt).getMonth();

    if (!Number.isNaN(month)) {
      monthlyOrders[month]++;
    }
  });

  const chartData = monthlyOrders.map((orders, index) => ({
    month:
      language === "ar"
        ? arMonths[index]
        : enMonths[index],
    orders,
  }));
if (workOrders.length === 0) {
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
          ? "No work orders"
          : "لا توجد أوامر عمل"}
      </Typography>

      <Typography variant="body2" color="text.disabled">
        {language === "en"
          ? "Create your first work order."
          : "ابدأ بإضافة أول أمر عمل."}
      </Typography>
    </Box>
  );
}
  return (
    <ResponsiveContainer
      width="100%"
      height={320}
    >
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Bar
          dataKey="orders"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}