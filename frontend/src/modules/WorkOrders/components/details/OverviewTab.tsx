import {
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import type { WorkOrder } from "../../types/workOrder";

type Props = {
  workOrder: WorkOrder;
  forkliftName?: string;
  technicianName?: string;
};

const maintenanceTypeLabel = {
  Repair: "إصلاح",
  Emergency: "طارئة",
  Periodic: "دورية",
};

export default function OverviewTab({
  workOrder,
  forkliftName,
  technicianName,
}: Props) {
  const Item = ({
    title,
    value,
  }: {
    title: string;
    value: string | number;
  }) => (
    <Paper
      variant="outlined"
      sx={{
        p: 2.5,
        borderRadius: 3,
        height: "100%",
      }}
    >
      <Typography
        variant="body2"
        color="text.secondary"
      >
        {title}
      </Typography>

      <Typography
        mt={1}
        fontWeight={700}
        fontSize={18}
      >
        {value || "-"}
      </Typography>
    </Paper>
  );

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <Item
          title="الرافعة"
          value={forkliftName ?? "-"}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <Item
          title="الفني المسؤول"
          value={technicianName ?? "-"}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <Item
          title="نوع الصيانة"
          value={
            maintenanceTypeLabel[
              workOrder.maintenanceType ?? "Repair"
            ]
          }
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <Item
          title="قراءة ساعات التشغيل"
          value={`${workOrder.hoursReading ?? 0} ساعة`}
        />
      </Grid>

      <Grid item xs={12}>
        <Paper
          variant="outlined"
          sx={{
            p: 3,
            borderRadius: 3,
          }}
        >
          <Stack spacing={2}>
            <div>
              <Typography
                color="text.secondary"
              >
                سبب العطل
              </Typography>

              <Typography mt={1}>
                {workOrder.failureReason || "-"}
              </Typography>
            </div>

            <div>
              <Typography
                color="text.secondary"
              >
                الإجراء المتخذ
              </Typography>

              <Typography mt={1}>
                {workOrder.actionTaken || "-"}
              </Typography>
            </div>

            <div>
              <Typography
                color="text.secondary"
              >
                الملاحظات
              </Typography>

              <Typography mt={1}>
                {workOrder.notes || "-"}
              </Typography>
            </div>
          </Stack>
        </Paper>
      </Grid>
    </Grid>
  );
}