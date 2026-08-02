import { Box, Typography } from "@mui/material";

import ForkliftKpiCards from "./ForkliftKpiCards";

export default function CostsTab() {
  return (
    <Box>
      <ForkliftKpiCards
        totalCost={0}
        monthlyCost={0}
        yearlyCost={0}
        hourCost={0}
      />

      <Typography
        variant="h6"
        sx={{ mt: 4, mb: 2 }}
      >
        تفاصيل التكاليف
      </Typography>

      <Typography color="text.secondary">
        سيتم عرض سجل تكاليف الصيانة وقطع الغيار
        والعمالة والإجماليات في هذا القسم.
      </Typography>
    </Box>
  );
}