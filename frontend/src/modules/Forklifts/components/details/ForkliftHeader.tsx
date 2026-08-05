import {
  Avatar,
  Box,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import StatusChip from "../../../../components/common/StatusChip";
import type { Forklift } from "../../types/forklift";

type Props = {
  forklift: Forklift;
};

export default function ForkliftHeader({
  forklift,
}: Props) {
  const cards = [
    {
      title: "الشركة",
      value: forklift.brand,
    },
    {
      title: "الموديل",
      value: forklift.model,
    },
    {
      title: "القسم",
      value: forklift.department?.name ?? "-",
    },
    {
      title: "الموقع",
      value: forklift.location,
    },
    {
      title: "الرقم التسلسلي",
      value: forklift.serialNumber,
    },
    {
      title: "سنة الصنع",
      value: forklift.manufactureYear,
    },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        borderRadius: 5,
        border: "1px solid #E2E8F0",
        bgcolor: "#FFFFFF",
      }}
    >
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }}
        spacing={4}
        alignItems="center"
      >
        <Avatar
          src={forklift.image}
          sx={{
            width: 140,
            height: 140,
            bgcolor: "primary.main",
            fontSize: 54,
            border: "5px solid #EEF2FF",
            boxShadow: "0 10px 25px rgba(0,0,0,.12)",
          }}
        >
          🚜
        </Avatar>

        <Box flex={1}>
          <Typography
            variant="h4"
            fontWeight={800}
          >
            {forklift.name}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              mt: .5,
              mb: 2,
            }}
          >
            {forklift.code}
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            mb={3}
          >
            <StatusChip status={forklift.status} />
          </Stack>

          <Grid
            container
            spacing={2}
          >
            {cards.map((item) => (
              <Grid
                item
                xs={12}
                sm={6}
                lg={4}
                key={item.title}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    height: "100%",
                    transition: ".25s",

                    "&:hover": {
                      borderColor: "#7C3AED",
                      transform: "translateY(-2px)",
                      boxShadow:
                        "0 8px 18px rgba(124,58,237,.10)",
                    },
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      mt: .6,
                      fontWeight: 700,
                      fontSize: 17,
                    }}
                  >
                    {item.value || "-"}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Stack>
    </Paper>
  );
}