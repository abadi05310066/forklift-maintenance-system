import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Box,
  Typography,
} from "@mui/material";
import type { AppLanguage } from "../../../theme/theme";
import type { WorkOrder } from "../../WorkOrders/types/workOrder";

type MaintenanceTypeChartProps = {
  language: AppLanguage;
  workOrders: WorkOrder[];
};

export default function MaintenanceTypeChart({
  language,
  workOrders,
}: MaintenanceTypeChartProps) {
  const open = workOrders.filter(
    (w) => w.status === "OPEN"
  ).length;

  const inProgress = workOrders.filter(
    (w) => w.status === "IN_PROGRESS"
  ).length;

  const completed = workOrders.filter(
    (w) => w.status === "COMPLETED"
  ).length;

  const data = [
    {
      name:
        language === "en"
          ? "Open"
          : "مفتوحة",
      value: open,
      color: "#EF4444",
    },
    {
      name:
        language === "en"
          ? "In Progress"
          : "قيد التنفيذ",
      value: inProgress,
      color: "#F59E0B",
    },
    {
      name:
        language === "en"
          ? "Completed"
          : "مكتملة",
      value: completed,
      color: "#22C55E",
    },
  ];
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
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={65}
          outerRadius={100}
          paddingAngle={4}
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
  );
}