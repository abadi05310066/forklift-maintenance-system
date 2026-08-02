import {
  Avatar,
  Box,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import SectionCard from "../common/SectionCard";
import type { Forklift } from "../../modules/Forklifts/types/forklift";

type Props = {
  asset: Forklift;
};

export default function AssetSummary({
  asset,
}: Props) {
  const statusColor =
    asset.status === "Working"
      ? "success"
      : asset.status === "Maintenance"
      ? "warning"
      : "error";

  return (
    <SectionCard
      title="ملخص الأصل"
      subtitle="Asset Summary"
    >
      <Grid
        container
        spacing={4}
        alignItems="center"
      >
        <Grid item xs={12} md="auto">
          <Avatar
            sx={{
              width: 110,
              height: 110,
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            🚜
          </Avatar>
        </Grid>

        <Grid item xs>
          <Stack spacing={2}>
            <Box>
              <Typography
                variant="h4"
                fontWeight={700}
              >
                {asset.name}
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
              >
                {asset.code}
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
            >
              <Chip
                label={asset.status}
                color={statusColor}
              />

              <Chip
                label={`Health ${asset.healthScore}%`}
                color="primary"
                variant="outlined"
              />
            </Stack>

            <Grid
              container
              spacing={2}
            >
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  القسم
                </Typography>

                <Typography fontWeight={600}>
                  {asset.department?.name ?? "-"}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  الموقع
                </Typography>

                <Typography fontWeight={600}>
                  {asset.location}
                </Typography>
              </Grid>
            </Grid>
          </Stack>
        </Grid>
      </Grid>
    </SectionCard>
  );
}