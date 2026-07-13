import { Box, Grid, Paper, Stack, Typography } from "@mui/material";
import FactoryRoundedIcon from "@mui/icons-material/FactoryRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import TimelineRoundedIcon from "@mui/icons-material/TimelineRounded";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";

import StatCard from "../../components/StatCard";
import { useForkliftStore } from "../Forklifts/store/forkliftStore";
import { useWorkOrderStore } from "../WorkOrders/store/workOrderStore";
import type { AppLanguage } from "../../theme/theme";

type DashboardPageProps = {
  language: AppLanguage;
};

const DashboardPage = ({ language }: DashboardPageProps) => {
  const forklifts = useForkliftStore(
  (state) => state.forklifts
);

const workOrders = useWorkOrderStore(
  (state) => state.workOrders
);

const workingForklifts = forklifts.filter(
  (item) => item.status === "Working"
).length;

const openWorkOrders = workOrders.filter(
  (item) =>
    item.status === "Open" ||
    item.status === "Assigned" ||
    item.status === "InProgress"
).length;

const completedWorkOrders = workOrders.filter(
  (item) => item.status === "Completed"
).length;

const totalMaintenanceCost = workOrders.reduce(
  (sum, item) => sum + item.totalCost,
  0
);
  const stats = [
    {
      title:
        language === "en"
          ? "Active forklifts"
          : "المناولة النشطة",
      value: workingForklifts.toString(),
      detail:
        language === "en"
          ? "Across 3 depots"
          : "في 3 مستودعات",
      icon: <FactoryRoundedIcon />,
    },
    {
      title:
        language === "en"
          ? "Open work orders"
          : "أوامر العمل المفتوحة",
      value: openWorkOrders.toString(),
      detail:
        language === "en"
          ? "2 urgent requests"
          : "طلبان عاجلان",
      icon: <BuildRoundedIcon />,
    },
    {
      title:
        language === "en"
          ? "Preventive completion"
          : "إكمال الوقائي",
      value: `${completedWorkOrders}`,
      detail:
        language === "en"
          ? "This month"
          : "هذا الشهر",
      icon: <TimelineRoundedIcon />,
    },
    {
      title:
        language === "en"
          ? "Critical alerts"
          : "تنبيهات حرجة",
      value: totalMaintenanceCost.toLocaleString(),
      detail:
        language === "en"
          ? "Requires review"
          : "تحتاج مراجعة",
      icon: <WarningRoundedIcon />,
    },
  ];

  return (
    <Stack spacing={3}>
      <Paper
        sx={{
          p: { xs: 3, md: 4 },
          bgcolor: "primary.main",
          color: "white",
        }}
      >
        <Typography
          variant="overline"
          sx={{ opacity: 0.8 }}
        >
          {language === "en"
            ? "Operations overview"
            : "نظرة عامة على العمليات"}
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mt: 1,
          }}
        >
          {language === "en"
            ? "Oscar Maintenance Management System"
            : "نظام أوسكار لإدارة الصيانة"}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mt: 1,
            maxWidth: 680,
            opacity: 0.95,
          }}
        >
          {language === "en"
            ? "Track fleet health, schedule maintenance, and improve uptime across every site."
            : "تابع صحة الأسطول، وخصص الصيانة، وحسّن وقت التشغيل في كل موقع."}
        </Typography>
      </Paper>

      <Grid container spacing={2.5}>
        {stats.map((stat) => (
          <Grid
            item
            xs={12}
            sm={6}
            lg={3}
            key={stat.title}
          >
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2.5}>
        <Grid
          item
          xs={12}
          lg={8}
        >
          <Paper
            sx={{
              p: 3,
              height: "100%",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              {language === "en"
                ? "Maintenance schedule"
                : "جدول الصيانة"}
            </Typography>

            <Box
              sx={{
                bgcolor: "background.default",
                borderRadius: 3,
                p: 2,
              }}
            >
              <Typography color="text.secondary">
                {language === "en"
                  ? "Planned inspections and preventive tasks are aligned with your service calendar."
                  : "تتم مواءمة التفتيشات المجدولة والمهام الوقائية مع تقويم الخدمة الخاص بك."}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid
          item
          xs={12}
          lg={4}
        >
          <Paper
            sx={{
              p: 3,
              height: "100%",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              {language === "en"
                ? "Service alerts"
                : "تنبيهات الخدمة"}
            </Typography>

            <Stack spacing={1.5}>
              <Box
                sx={{
                  bgcolor: "background.default",
                  borderRadius: 2,
                  p: 2,
                }}
              >
                <Typography fontWeight={600}>
                  Forklift F-102
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {language === "en"
                    ? "Battery replacement due tomorrow"
                    : "استبدال البطارية غدًا"}
                </Typography>
              </Box>

              <Box
                sx={{
                  bgcolor: "background.default",
                  borderRadius: 2,
                  p: 2,
                }}
              >
                <Typography fontWeight={600}>
                  Forklift F-118
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {language === "en"
                    ? "Brake inspection overdue"
                    : "فحص الفرامل متأخر"}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default DashboardPage;