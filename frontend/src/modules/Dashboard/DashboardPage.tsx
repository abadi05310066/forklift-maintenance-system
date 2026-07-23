import {

  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { useEffect } from "react";
import FactoryRoundedIcon from "@mui/icons-material/FactoryRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import TimelineRoundedIcon from "@mui/icons-material/TimelineRounded";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import HeroBanner from "./components/HeroBanner";
import PageHeader from "../../components/common/PageHeader";
import SectionCard from "../../components/common/SectionCard";
import BaseStatsCard from "../../components/common/BaseStatsCard";
import AlertsPanel from "./components/AlertsPanel";
import FleetStatusCard from "./components/FleetStatusCard";
import { useForkliftStore } from "../Forklifts/store/forkliftStore";
import { useWorkOrderStore } from "../WorkOrders/store/workOrderStore";
import AnalyticsSection from "./components/AnalyticsSection";
import type { AppLanguage } from "../../theme/theme";

type DashboardPageProps = {
  language: AppLanguage;
};

export default function DashboardPage({
  language,
}: DashboardPageProps) {
  const forklifts = useForkliftStore(
    (state) => state.forklifts
  );
const loadForklifts = useForkliftStore(
  (state) => state.loadForklifts
);
  const workOrders = useWorkOrderStore(
    (state) => state.workOrders
  );
const loadWorkOrders = useWorkOrderStore(
  (state) => state.loadWorkOrders
);

useEffect(() => {
  loadForklifts();
  loadWorkOrders();
}, [loadForklifts, loadWorkOrders]);
  const workingForklifts = forklifts.filter(
    (f) => f.status === "Working"
  ).length;

  const maintenanceForklifts = forklifts.filter(
    (f) => f.status === "Maintenance"
  ).length;

  const stoppedForklifts = forklifts.filter(
    (f) => f.status === "Stopped"
  ).length;

  const openWorkOrders = workOrders.filter(
    (w) =>
      w.status === "Open" ||
      w.status === "InProgress"
  ).length;

  const completedWorkOrders = workOrders.filter(
    (w) => w.status === "Completed"
  ).length;

  const totalMaintenanceCost = workOrders.reduce(
    (sum, item) => sum + item.actualCost,
    0
  );

  const totalForklifts = forklifts.length || 1;

const stats = [
  {
    title:
      language === "en"
        ? "Working Forklifts"
        : "الرافعات العاملة",

    value: workingForklifts,

    detail:
      language === "en"
        ? "Ready for operation"
        : "جاهزة للتشغيل",

    trend: "+6%",

    progress: Math.round(
      (workingForklifts / totalForklifts) * 100
    ),

    footer:
      language === "en"
        ? `Out of ${totalForklifts}`
        : `من أصل ${totalForklifts}`,

    icon: <FactoryRoundedIcon />,
  },

  {
    title:
      language === "en"
        ? "Open Work Orders"
        : "أوامر العمل المفتوحة",

    value: openWorkOrders,

    detail:
      language === "en"
        ? "Need follow-up"
        : "تحتاج متابعة",

    trend: "-3%",

    progress: Math.min(openWorkOrders * 10, 100),

    footer:
      language === "en"
        ? `${openWorkOrders} Active`
        : `${openWorkOrders} نشطة`,

    icon: <BuildRoundedIcon />,
  },

  {
    title:
      language === "en"
        ? "Completed Orders"
        : "الأوامر المكتملة",

    value: completedWorkOrders,

    detail:
      language === "en"
        ? "Completed successfully"
        : "تم إنجازها",

    trend: "+18%",

    progress:
      workOrders.length > 0
        ? Math.round(
            (completedWorkOrders / workOrders.length) * 100
          )
        : 0,

    footer:
      language === "en"
        ? `${workOrders.length} Total`
        : `${workOrders.length} إجمالي`,

    icon: <TimelineRoundedIcon />,
  },

  {
    title:
      language === "en"
        ? "Maintenance Cost"
        : "تكلفة الصيانة",

    value: `${new Intl.NumberFormat(
      language === "en"
        ? "en-US"
        : "ar-SA"
    ).format(totalMaintenanceCost)} ريال`,

    detail:
      language === "en"
        ? "Actual maintenance cost"
        : "إجمالي التكلفة",

    trend: "+12%",

    progress: 78,

    footer:
      language === "en"
        ? "Current Year"
        : "العام الحالي",

    icon: <WarningRoundedIcon />,
  },
];
  return (
  <Stack spacing={4}>
    <PageHeader
      title={
        language === "en"
          ? "Dashboard"
          : "لوحة التحكم"
      }
      subtitle={
        language === "en"
          ? "Monitor fleet performance, maintenance activities and operational KPIs."
          : "تابع أداء الأسطول وأنشطة الصيانة ومؤشرات الأداء الرئيسية."
      }
    />

    <HeroBanner language={language} />

    <Grid container spacing={3}>
      {stats.map((stat) => (
        <Grid
          item
          xs={12}
          sm={6}
          lg={3}
          key={stat.title}
        >
          <BaseStatsCard {...stat} />
        </Grid>
      ))}
    </Grid>

    <Grid container spacing={3}>
      
  <Grid
  item
  xs={12}
  lg={8}
>
  <FleetStatusCard
    language={language}
    working={workingForklifts}
    maintenance={maintenanceForklifts}
    stopped={stoppedForklifts}
  />
</Grid>

<Grid
  item
  xs={12}
  lg={4}
>
  <AlertsPanel
    language={language}
    workOrders={workOrders}
  />
</Grid>
<AnalyticsSection
  language={language}
  workOrders={workOrders}
  forklifts={forklifts}
/>
<Grid
  item
  xs={12}
>
  <SectionCard
    title={
      language === "en"
        ? "Recent Work Orders"
        : "آخر أوامر العمل"
    }
    subtitle={
      language === "en"
        ? "Latest maintenance activities"
        : "آخر أنشطة الصيانة"
    }
  >
    <Stack spacing={2}>
      {workOrders
        .slice(0, 5)
        .map((order) => (
          <Stack
            key={order.id}
            direction="row"
            justifyContent="space-between"
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: "background.default",
            }}
          >
            <Typography fontWeight={600}>
              {order.title}
            </Typography>

            <Typography
              color="text.secondary"
            >
              {order.status}
            </Typography>
          </Stack>
        ))}
    </Stack>
  </SectionCard>
</Grid>

    </Grid>
  </Stack>
);
}