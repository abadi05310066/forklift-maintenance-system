import {
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import BuildIcon from "@mui/icons-material/Build";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import EngineeringIcon from "@mui/icons-material/Engineering";
import PaymentsIcon from "@mui/icons-material/Payments";

import { useWorkOrderStore } from "../store/workOrderStore";

const WorkOrdersStats = () => {
  const workOrders = useWorkOrderStore(
    (state) => state.workOrders
  );

  const stats = [
    {
      title: "إجمالي الأوامر",
      value: workOrders.length,
      icon: <BuildIcon color="primary" fontSize="large" />,
    },
    {
      title: "مفتوحة",
      value: workOrders.filter(
        (w) => w.status === "Open"
      ).length,
      icon: (
        <PendingActionsIcon
          color="warning"
          fontSize="large"
        />
      ),
    },
    {
      title: "تحت التنفيذ",
      value: workOrders.filter(
        (w) => w.status === "InProgress"
      ).length,
      icon: (
        <EngineeringIcon
          color="info"
          fontSize="large"
        />
      ),
    },
    {
      title: "مكتملة",
      value: workOrders.filter(
        (w) => w.status === "Completed"
      ).length,
      icon: (
        <CheckCircleIcon
          color="success"
          fontSize="large"
        />
      ),
    },
    {
      title: "إجمالي التكلفة",
      value:
        workOrders
          .reduce(
            (sum, w) =>
              sum +
              (w.actualCost ||
                w.estimatedCost),
            0
          )
          .toLocaleString() + " ريال",
      icon: (
        <PaymentsIcon
          color="secondary"
          fontSize="large"
        />
      ),
    },
  ];

  return (
    <Grid
      container
      spacing={2}
      sx={{ mb: 3 }}
    >
      {stats.map((item) => (
        <Grid
          item
          xs={12}
          sm={6}
          md={2.4 as any}
          key={item.title}
        >
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 4,
            }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <div>
                <Typography
                  color="text.secondary"
                  variant="body2"
                >
                  {item.title}
                </Typography>

                <Typography
                  variant="h4"
                  fontWeight={700}
                  mt={1}
                >
                  {item.value}
                </Typography>
              </div>

              {item.icon}
            </Stack>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default WorkOrdersStats;