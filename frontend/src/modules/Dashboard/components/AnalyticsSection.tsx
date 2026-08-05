import { Grid } from "@mui/material";

import SectionCard from "../../../components/common/SectionCard";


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
  sx={{
    "& .MuiPaper-root": {
      height: "100%",
    },
  }}
>
    
     <Grid container spacing={3}>
  <Grid item xs={12}>
    <SectionCard
      title={
        language === "en"
          ? "Analytics"
          : "التحليلات"
      }
    >
      سيتم إضافة الرسوم البيانية لاحقًا.
    </SectionCard>
  </Grid>
</Grid>
  
       
    </SectionCard>
  );
}