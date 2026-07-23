import {
  Avatar,
  Box,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";

import SectionCard from "../../../components/common/SectionCard";

import type { WorkOrder } from "../../WorkOrders/types/workOrder";
import type { AppLanguage } from "../../../theme/theme";

type AlertsPanelProps = {
  language: AppLanguage;
  workOrders: WorkOrder[];
};

export default function AlertsPanel({
  language,
  workOrders,
}: AlertsPanelProps) {
  const alerts = workOrders
    .filter((w) => w.status !== "Completed")
    .slice(0, 5);

  return (
    <SectionCard
      title={
        language === "en"
          ? "Service Alerts"
          : "تنبيهات الصيانة"
      }
      subtitle={
        language === "en"
          ? "Latest maintenance notifications"
          : "آخر التنبيهات"
      }
    >
      <Stack spacing={2}>
        {alerts.length === 0 && (
          <Typography
            color="text.secondary"
            textAlign="center"
          >
            {language === "en"
              ? "No active alerts"
              : "لا توجد تنبيهات"}
          </Typography>
        )}

        {alerts.map((order) => {
          const urgent =
            order.priority === "High";

          return (
            <Box
              key={order.id}
              sx={{
                p: 2,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                transition: ".25s",

                "&:hover": {
                  boxShadow:
                    "0 12px 24px rgba(15,23,42,.08)",
                },
              }}
            >
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
              >
                <Avatar
                  sx={{
                    bgcolor: urgent
                      ? "#FEE2E2"
                      : "#EFF6FF",
                    color: urgent
                      ? "#DC2626"
                      : "#2563EB",
                  }}
                >
                  {urgent ? (
                    <ErrorOutlineRoundedIcon />
                  ) : (
                    <BuildRoundedIcon />
                  )}
                </Avatar>

                <Box flex={1}>
                  <Typography
                    fontWeight={700}
                  >
                    {order.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {order.description}
                  </Typography>
                </Box>
                                <Chip
                  label={
                    urgent
                      ? language === "en"
                        ? "High"
                        : "عالية"
                      : language === "en"
                      ? "Normal"
                      : "عادية"
                  }
                  color={
                    urgent
                      ? "error"
                      : "primary"
                  }
                  size="small"
                />
              </Stack>

              <Stack
                direction="row"
                justifyContent="space-between"
                sx={{ mt: 2 }}
              >
                <Typography
                  variant="caption"
                  color="text.secondary"
                >
                  {language === "en"
                    ? "Status"
                    : "الحالة"}
                </Typography>

                <Typography
                  variant="caption"
                  fontWeight={700}
                >
                  {order.status}
                </Typography>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </SectionCard>
  );
}