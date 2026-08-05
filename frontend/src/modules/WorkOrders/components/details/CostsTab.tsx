import {
  PaidRounded,
  BuildRounded,
  EngineeringRounded,
  TrendingUpRounded,
} from "@mui/icons-material";

import {
  Box,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import type { WorkOrder } from "../../types/workOrder";

type Props = {
  workOrder: WorkOrder;
};

export default function CostsTab({
  workOrder,
}: Props) {
  const cards = [
    {
      title: "تكلفة العمالة",
      value: `${workOrder.laborCost.toLocaleString()} ريال`,
      icon: <EngineeringRounded color="primary" />,
    },
    {
      title: "تكلفة قطع الغيار",
      value: `${workOrder.partsCost.toLocaleString()} ريال`,
      icon: <BuildRounded color="warning" />,
    },
    {
      title: "التكلفة الفعلية",
      value: `${workOrder.actualCost.toLocaleString()} ريال`,
      icon: <PaidRounded color="success" />,
    },
    {
      title: "إجمالي التكلفة",
      value: `${workOrder.totalCost.toLocaleString()} ريال`,
      icon: <TrendingUpRounded color="secondary" />,
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(240px,1fr))",
        gap: 2,
      }}
    >
      {cards.map((card) => (
        <Paper
          key={card.title}
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid #E2E8F0",
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography
                color="text.secondary"
              >
                {card.title}
              </Typography>

              <Typography
                mt={1}
                fontWeight={700}
                fontSize={24}
              >
                {card.value}
              </Typography>
            </Box>

            {card.icon}
          </Stack>
        </Paper>
      ))}
    </Box>
  );
}