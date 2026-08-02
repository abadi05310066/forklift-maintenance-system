import { Grid } from "@mui/material";

import InfoCard from "../../../components/common/BaseInfoCard";
import type { Forklift } from "../types/forklift";

type Props = {
  forklift: Forklift;
};

export default function SpecificationsTab({
  forklift,
}: Props) {
  return (
    <Grid container spacing={3}>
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
          title="عداد الساعات"
          value={forklift.hourMeter ?? "-"}
        />
      </Grid>

      <Grid item xs={12}>
        <InfoCard
          title="ملاحظات"
          value={forklift.notes ?? "لا توجد ملاحظات"}
        />
      </Grid>
    </Grid>
  );
}