import {
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
  Divider,
} from "@mui/material";

import type { Forklift } from "../types/forklift";

type Props = {
  forklift: Forklift;
};

const Item = ({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) => (
  <Grid item xs={12} md={6}>
    <Card variant="outlined">
      <CardContent>
        <Typography
          variant="caption"
          color="text.secondary"
        >
          {title}
        </Typography>

        <Typography
          variant="h6"
          fontWeight={600}
          mt={1}
        >
          {value || "-"}
        </Typography>
      </CardContent>
    </Card>
  </Grid>
);

const ForkliftInformationTab = ({
  forklift,
}: Props) => {
  return (
    <Stack spacing={3}>
      <Typography
        variant="h5"
        fontWeight={700}
      >
        معلومات الرافعة
      </Typography>

      <Divider />

      <Grid container spacing={2}>
        <Item
          title="رقم الرافعة"
          value={forklift.code}
        />

        <Item
          title="اسم الرافعة"
          value={forklift.name}
        />

        <Item
          title="الشركة المصنعة"
          value={forklift.brand}
        />

        <Item
          title="الموديل"
          value={forklift.model}
        />

        <Item
          title="الرقم التسلسلي"
          value={forklift.serialNumber}
        />

        <Item
          title="سنة الصنع"
          value={forklift.manufactureYear}
        />

        <Item
          title="نوع الوقود"
          value={forklift.fuelType}
        />

        <Item
          title="القسم"
          value={forklift.department}
        />

        <Item
          title="الموقع"
          value={forklift.location}
        />

        <Item
          title="ساعات التشغيل"
          value={`${forklift.operatingHours} ساعة`}
        />

        <Item
          title="Health Score"
          value={`${forklift.healthScore}%`}
        />

        <Item
          title="تكلفة الشراء"
          value={`${forklift.purchaseCost.toLocaleString()} ريال`}
        />

        <Item
          title="إجمالي الصيانة"
          value={`${forklift.totalMaintenanceCost.toLocaleString()} ريال`}
        />

        <Item
          title="آخر صيانة"
          value={forklift.lastMaintenance || "-"}
        />

        <Item
          title="الصيانة القادمة"
          value={forklift.nextMaintenance || "-"}
        />

        <Item
          title="الضمان"
          value={forklift.warrantyExpiry || "-"}
        />
      </Grid>

      <Card variant="outlined">
        <CardContent>
          <Typography
            variant="subtitle2"
            color="text.secondary"
          >
            الملاحظات
          </Typography>

          <Typography mt={1}>
            {forklift.notes || "لا توجد ملاحظات"}
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default ForkliftInformationTab;