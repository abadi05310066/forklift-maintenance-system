import {
  Grid,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import InfoCard from "../../../../components/common/BaseInfoCard";
import type { Forklift } from "../../types/forklift";

type Props = {
  forklift: Forklift;
};

export default function OverviewTab({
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
          mb={2}
        >
          حالة الرافعة
        </Typography>

        <Typography
          fontWeight={700}
          fontSize={32}
          color="primary.main"
        >
          {forklift.healthScore}%
        </Typography>

        <LinearProgress
          variant="determinate"
          value={forklift.healthScore}
          sx={{
            mt: 2,
            height: 10,
            borderRadius: 999,
          }}
        />

        <Grid
          container
          spacing={2}
          mt={2}
        >
          <Grid item xs={6} md={3}>
            <InfoCard
              title="ساعات التشغيل"
              value={`${forklift.operatingHours} ساعة`}
            />
          </Grid>

          <Grid item xs={6} md={3}>
            <InfoCard
              title="الحالة"
              value={forklift.status}
            />
          </Grid>

          <Grid item xs={6} md={3}>
            <InfoCard
              title="القسم"
              value={
                forklift.department?.name ?? "-"
              }
            />
          </Grid>

          <Grid item xs={6} md={3}>
            <InfoCard
              title="الموقع"
              value={forklift.location}
            />
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <InfoCard
            title="رقم الأصل"
            value={forklift.code}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <InfoCard
            title="الشركة"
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
            title="الرقم التسلسلي"
            value={forklift.serialNumber}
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
            title="نوع الطاقة"
            value={forklift.fuelType ?? "-"}
          />
        </Grid>
      </Grid>
    </Stack>
  );
}