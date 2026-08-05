import {
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import InfoCard from "../../../../components/common/BaseInfoCard";
import type { Forklift } from "../../types/forklift";

type Props = {
  forklift: Forklift;
};

export default function SpecificationsTab({
  forklift,
}: Props) {
  return (
    <Stack spacing={3}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 4,
          border: "1px solid #E2E8F0",
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          mb={3}
        >
          المواصفات الفنية
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <InfoCard
              title="الرقم التسلسلي"
              value={forklift.serialNumber}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <InfoCard
              title="الشركة المصنعة"
              value={forklift.brand}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <InfoCard
              title="الموديل"
              value={forklift.model}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <InfoCard
              title="سنة الصنع"
              value={forklift.manufactureYear}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <InfoCard
              title="نوع الوقود"
              value={forklift.fuelType ?? "-"}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <InfoCard
              title="القسم"
              value={forklift.department?.name ?? "-"}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <InfoCard
              title="الموقع"
              value={forklift.location}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <InfoCard
              title="عداد الساعات"
              value={forklift.hourMeter ?? "-"}
            />
          </Grid>

          <Grid item xs={12}>
            <InfoCard
              title="ملاحظات"
              value={
                forklift.notes ??
                "لا توجد ملاحظات"
              }
            />
          </Grid>
        </Grid>
      </Paper>
    </Stack>
  );
}