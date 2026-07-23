import { useNavigate, useParams } from "react-router-dom";
import {
  Avatar,

  Button,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import StatusChip from "../../components/common/StatusChip";
import PageContainer from "../../components/page/PageContainer";
import InfoCard from "../../components/common/BaseInfoCard";
import { useForkliftStore } from "./store/forkliftStore";

const ForkliftDetailsPage = () => {
  const navigate = useNavigate();
const { id } = useParams();

  const forklift = useForkliftStore((state) =>
    state.getForkliftById(Number(id))
  );

  if (!forklift) {
    return (
      <PageContainer>
        <Typography variant="h5">
          الرافعة غير موجودة
        </Typography>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Button
          startIcon={<ArrowBackIcon />}
          variant="outlined"
        >
          رجوع
        </Button>

        <Button
  startIcon={<EditIcon />}
  variant="contained"
  onClick={() =>
    navigate(`/forklifts/${forklift.id}/edit`)
  }
>
  تعديل
</Button>
      </Stack>

      <Grid container spacing={4}>
        <Grid item xs={12} md={3}>
          <Avatar
            sx={{
              width: 180,
              height: 180,
              fontSize: 70,
              bgcolor: "#0F4C81",
            }}
          >
            🚜
          </Avatar>
        </Grid>

        <Grid item xs={12} md={9}>
          <Typography variant="h4" fontWeight={700}>
  {forklift.name}
</Typography>

<StatusChip status={forklift.status} />

<Typography
  color="text.secondary"
  mt={1}
>
  {forklift.code}
</Typography>

          <Stack spacing={1.5} mt={2}>
  <Typography>
    <strong>رقم الرافعة:</strong> {forklift.code}
  </Typography>

  <Typography>
    <strong>الشركة:</strong> {forklift.brand}
  </Typography>

  <Typography>
    <strong>الموديل:</strong> {forklift.model}
  </Typography>

  <Typography>
    <strong>القسم:</strong> {forklift.department?.name ?? "-"}
  </Typography>

  <Typography>
    <strong>الموقع:</strong> {forklift.location}
  </Typography>

  <Typography>
    <strong>الرقم التسلسلي:</strong> {forklift.serialNumber}
  </Typography>

  <Typography>
    <strong>سنة الصنع:</strong> {forklift.manufactureYear}
  </Typography>
</Stack>
        </Grid>
      </Grid>

      <Grid container spacing={3} mt={5}>
        <Grid item xs={12} sm={6} md={3}>
          <InfoCard
            title="Health"
            value={`${forklift.healthScore}%`}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <InfoCard
            title="ساعات التشغيل"
            value={forklift.operatingHours}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <InfoCard
            title="قيمة الشراء"
            value={`${forklift.purchaseCost.toLocaleString()} ريال`}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <InfoCard
            title="الحالة"
            value={forklift.status}
          />
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default ForkliftDetailsPage;