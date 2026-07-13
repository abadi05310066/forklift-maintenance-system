import {
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";

import { useForkliftStore } from "../store/forkliftStore";

const StatsCards = () => {
  const forklifts = useForkliftStore(
    (state) => state.forklifts
  );

  const totalForklifts = forklifts.length;

  const working = forklifts.filter(
    (item) => item.status === "Working"
  ).length;

  const maintenance = forklifts.filter(
    (item) => item.status === "Maintenance"
  ).length;

  const stopped = forklifts.filter(
    (item) => item.status === "Stopped"
  ).length;

  const averageHealth =
    forklifts.length === 0
      ? 0
      : Math.round(
          forklifts.reduce(
            (sum, item) =>
              sum + item.healthScore,
            0
          ) / forklifts.length
        );

  const totalMaintenanceCost =
    forklifts.reduce(
      (sum, item) =>
        sum + item.totalMaintenanceCost,
      0
    );

  const cards = [
    {
      title: "إجمالي الرافعات",
      value: totalForklifts,
      color: "#1565C0",
    },
    {
      title: "تعمل",
      value: working,
      color: "#2E7D32",
    },
    {
      title: "تحت الصيانة",
      value: maintenance,
      color: "#ED6C02",
    },
    {
      title: "متوقفة",
      value: stopped,
      color: "#D32F2F",
    },
    {
      title: "متوسط Health",
      value: `${averageHealth}%`,
      color: "#00897B",
    },
    {
      title: "إجمالي التكلفة",
      value: `${totalMaintenanceCost.toLocaleString()} ريال`,
      color: "#6A1B9A",
    },
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          lg={2}
          key={card.title}
        >
          <Card
            elevation={3}
            sx={{
              borderRadius: 4,
              borderTop: `5px solid ${card.color}`,
              height: "100%",
            }}
          >
            <CardContent>
              <Typography
                variant="body2"
                color="text.secondary"
              >
                {card.title}
              </Typography>

              <Typography
                variant="h4"
                fontWeight={700}
                sx={{
                  color: card.color,
                  mt: 1,
                }}
              >
                {card.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default StatsCards;