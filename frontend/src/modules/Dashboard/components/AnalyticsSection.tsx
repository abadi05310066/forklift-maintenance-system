import { Grid } from "@mui/material";

import SectionCard from "../../../components/common/SectionCard";
import FleetAvailabilityGauge from "./FleetAvailabilityGauge";
import MaintenanceCostChart from "./MaintenanceCostChart";
import MaintenanceTypeChart from "./MaintenanceTypeChart";
import WorkOrdersChart from "./WorkOrdersChart";

import type { AppLanguage } from "../../../theme/theme";
import type { WorkOrder } from "../../WorkOrders/types/workOrder";
import type { Forklift } from "../../Forklifts/types/forklift";

type AnalyticsSectionProps = {
  language: AppLanguage;
  workOrders: WorkOrder[];
  forklifts: Forklift[];
};

export default function AnalyticsSection({
  language,
  workOrders,
  forklifts,
}: AnalyticsSectionProps) {
  return (
    <SectionCard
      title={
        language === "en"
          ? "Maintenance Analytics"
          : "تحليلات الصيانة"
      }
      subtitle={
        language === "en"
          ? "Performance indicators and maintenance trends"
          : "مؤشرات الأداء واتجاهات الصيانة"
      }
    >
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <SectionCard
            title={
              language === "en"
                ? "Maintenance Cost"
                : "تكلفة الصيانة"
            }
          >
            <MaintenanceCostChart
              language={language}
              workOrders={workOrders}
            />
          </SectionCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <SectionCard
            title={
              language === "en"
                ? "Work Orders"
                : "أوامر العمل"
            }
          >
            <WorkOrdersChart
              language={language}
              workOrders={workOrders}
            />
          </SectionCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <SectionCard
            title={
              language === "en"
                ? "Fleet Availability"
                : "جاهزية الأسطول"
            }
          >
            <FleetAvailabilityGauge
              language={language}
              forklifts={forklifts}
            />
          </SectionCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <SectionCard
            title={
              language === "en"
                ? "Maintenance Status"
                : "حالة أوامر العمل"
            }
          >
            <MaintenanceTypeChart
              language={language}
              workOrders={workOrders}
            />
          </SectionCard>
        </Grid>
      </Grid>
    </SectionCard>
  );
}