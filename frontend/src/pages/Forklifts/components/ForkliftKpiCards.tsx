import { Grid, Paper, Typography } from "@mui/material";

type Props = {
  totalCost: number;
  monthlyCost: number;
  yearlyCost: number;
  hourCost: number;
};

type CardProps = {
  title: string;
  value: string;
};

const StatCard = ({ title, value }: CardProps) => {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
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
        variant="h4"
        fontWeight={700}
        mt={1}
      >
        {value}
      </Typography>
    </Paper>
  );
};

const ForkliftKpiCards = ({
  totalCost,
  monthlyCost,
  yearlyCost,
  hourCost,
}: Props) => {
  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={12} md={3}>
        <StatCard
          title="إجمالي تكلفة الصيانة"
          value={`${totalCost.toLocaleString()} ريال`}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <StatCard
          title="تكلفة هذا الشهر"
          value={`${monthlyCost.toLocaleString()} ريال`}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <StatCard
          title="تكلفة هذه السنة"
          value={`${yearlyCost.toLocaleString()} ريال`}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <StatCard
          title="تكلفة ساعة التشغيل"
          value={`${hourCost} ريال`}
        />
      </Grid>
    </Grid>
  );
};

export default ForkliftKpiCards;