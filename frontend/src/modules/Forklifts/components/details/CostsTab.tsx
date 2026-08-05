import {
  LockRounded,
  PaidRounded,
} from "@mui/icons-material";

import {
  Alert,
  Box,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { useAuthStore } from "../../../../store/authStore";
import { Permissions } from "../../../../types/permissions";

import ForkliftKpiCards from "../ForkliftKpiCards";

export default function CostsTab() {
  const canViewCosts = useAuthStore((state) =>
    state.hasPermission(Permissions.VIEW_COSTS)
  );

  if (!canViewCosts) {
    return (
      <Alert
        severity="warning"
        icon={<LockRounded />}
      >
        لا تملك صلاحية عرض التكاليف.
      </Alert>
    );
  }

  return (
    <Stack spacing={3}>
      <ForkliftKpiCards
        totalCost={24580}
        monthlyCost={2850}
        yearlyCost={14120}
        hourCost={23.8}
      />

      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 4,
          border: "1px solid #E2E8F0",
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          mb={2}
        >
          <PaidRounded color="success" />

          <Typography
            variant="h6"
            fontWeight={700}
          >
            تفاصيل التكاليف
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: 2,
          }}
        >
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography color="text.secondary">
              تكلفة الصيانة
            </Typography>

            <Typography
              mt={1}
              fontSize={24}
              fontWeight={700}
            >
              8,750 ريال
            </Typography>
          </Paper>

          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography color="text.secondary">
              تكلفة قطع الغيار
            </Typography>

            <Typography
              mt={1}
              fontSize={24}
              fontWeight={700}
            >
              11,300 ريال
            </Typography>
          </Paper>

          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography color="text.secondary">
              تكلفة العمالة
            </Typography>

            <Typography
              mt={1}
              fontSize={24}
              fontWeight={700}
            >
              4,530 ريال
            </Typography>
          </Paper>

          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography color="text.secondary">
              إجمالي التكلفة
            </Typography>

            <Typography
              mt={1}
              fontSize={24}
              fontWeight={700}
              color="success.main"
            >
              24,580 ريال
            </Typography>
          </Paper>
        </Box>
      </Paper>
    </Stack>
  );
}