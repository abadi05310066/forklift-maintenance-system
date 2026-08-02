import { Grid } from "@mui/material";
import BaseStatsCard from "../../../components/common/BaseStatsCard";

type Props = {
  stats: any[];
};

export default function ExecutiveStats({ stats }: Props) {
  return (
    <Grid container spacing={3}>
      {stats.map((stat) => (
        <Grid item xs={12} sm={6} lg={3} key={stat.title}>
          <BaseStatsCard {...stat} />
        </Grid>
      ))}
    </Grid>
  );
}