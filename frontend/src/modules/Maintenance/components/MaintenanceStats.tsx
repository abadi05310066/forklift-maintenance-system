import Grid from "@mui/material/Grid";
import BuildIcon from "@mui/icons-material/Build";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import StatCard from "../../../components/common/StatCard";

const MaintenanceStats = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={3}>
        <StatCard
          title="إجمالي الأوامر"
          value={128}
          icon={<BuildIcon />}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <StatCard
          title="مفتوحة"
          value={14}
          icon={<PendingActionsIcon />}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <StatCard
          title="مكتملة"
          value={102}
          icon={<CheckCircleIcon />}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <StatCard
          title="حرجة"
          value={5}
          icon={<WarningAmberIcon />}
        />
      </Grid>
    </Grid>
  );
};

export default MaintenanceStats;