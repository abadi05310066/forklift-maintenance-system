import { Grid } from "@mui/material";

import InfoCard from "../../../components/common/BaseInfoCard";
import type { Forklift } from "../types/forklift";

type Props = {
  forklift: Forklift;
};

export default function OverviewTab({
  forklift,
}: Props) {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <InfoCard
          title="رقم الأصل"
          value={forklift.code}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="الشركة المصنعة"
          value={forklift.brand}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="الموديل"
          value={forklift.model}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="الرقم التسلسلي"
          value={forklift.serialNumber}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="سنة الصنع"
          value={forklift.manufactureYear}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="نوع الوقود"
          value={forklift.fuelType ?? "-"}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="القسم"
          value={forklift.department?.name ?? "-"}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="الموقع"
          value={forklift.location}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="ساعات التشغيل"
          value={forklift.operatingHours}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="درجة الصحة"
          value={`${forklift.healthScore}%`}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="قيمة الشراء"
          value={`${forklift.purchaseCost.toLocaleString()} ريال`}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <InfoCard
          title="الحالة"
          value={forklift.status}
        />
      </Grid>
    </Grid>
  );
}