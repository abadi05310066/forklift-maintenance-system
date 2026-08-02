import {
  Avatar,
  Box,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import StatusChip from "../../../components/common/StatusChip";
import type { Forklift } from "../types/forklift";

type Props = {
  forklift: Forklift;
};

export default function ForkliftHeader({
  forklift,
}: Props) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        borderRadius: 4,
      }}
    >
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }}
        spacing={4}
      >
        <Avatar
          sx={{
            width: 130,
            height: 130,
            fontSize: 52,
            bgcolor: "primary.main",
          }}
        >
          🚜
        </Avatar>

        <Box flex={1}>
          <Typography
            variant="h4"
            fontWeight={700}
          >
            {forklift.name}
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            mt={1}
          >
            <StatusChip
              status={forklift.status}
            />
          </Stack>

          <Typography
            color="text.secondary"
            mt={2}
          >
            {forklift.code}
          </Typography>

          <Grid
            container
            spacing={2}
            mt={1}
          >
            <Grid item xs={12} md={6}>
              <Typography>
                <strong>الشركة:</strong>{" "}
                {forklift.brand}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography>
                <strong>الموديل:</strong>{" "}
                {forklift.model}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography>
                <strong>القسم:</strong>{" "}
                {forklift.department?.name ??
                  "-"}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography>
                <strong>الموقع:</strong>{" "}
                {forklift.location}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography>
                <strong>الرقم التسلسلي:</strong>{" "}
                {forklift.serialNumber}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography>
                <strong>سنة الصنع:</strong>{" "}
                {forklift.manufactureYear}
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Stack>
    </Paper>
  );
}