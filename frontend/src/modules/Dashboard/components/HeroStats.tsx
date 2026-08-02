import {
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import FactoryRoundedIcon from "@mui/icons-material/FactoryRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import PaidRoundedIcon from "@mui/icons-material/PaidRounded";

type HeroStatsProps = {
  language: "ar" | "en";
};

export default function HeroStats({
  language,
}: HeroStatsProps) {
  const cards = [
    {
      title:
        language === "en"
          ? "Working Forklifts"
          : "الرافعات العاملة",
      value: "12",
      icon: <FactoryRoundedIcon />,
    },
    {
      title:
        language === "en"
          ? "Open Work Orders"
          : "أوامر العمل",
      value: "5",
      icon: <BuildRoundedIcon />,
    },
    {
      title:
        language === "en"
          ? "Maintenance Cost"
          : "تكلفة الصيانة",
      value: "18,450",
      icon: <PaidRoundedIcon />,
    },
    {
      title:
        language === "en"
          ? "Critical Alerts"
          : "التنبيهات",
      value: "2",
      icon: <WarningAmberRoundedIcon />,
    },
  ];

  return (
    <Grid container spacing={2}>
      {cards.map((card) => (
        <Grid
          item
          xs={6}
          md={3}
          key={card.title}
        >
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 4,
              background:
                "rgba(255,255,255,.12)",
              backdropFilter: "blur(18px)",
              border:
                "1px solid rgba(255,255,255,.18)",
              color: "#fff",
            }}
          >
            <Stack spacing={1.5}>
              {card.icon}

              <Typography
                variant="h5"
                fontWeight={800}
              >
                {card.value}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  opacity: .9,
                }}
              >
                {card.title}
              </Typography>
            </Stack>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}