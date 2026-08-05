import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";

import FactoryImage from "../../../assets/images/oscar-factory.png";

import type { AppLanguage } from "../../../theme/theme";

type Props = {
  language: AppLanguage;
};

export default function DashboardHero({
  language,
}: Props) {

  const today = new Date().toLocaleDateString(
    language === "en" ? "en-US" : "ar-SA",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <Paper
      elevation={0}
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 6,
        height: 210,

        backgroundImage: `url(${FactoryImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",

        boxShadow:
          "0 25px 60px rgba(30,41,59,.15)",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg,rgba(29,25,78,.78) 0%,rgba(54,32,120,.55) 55%,rgba(0,0,0,.15) 100%)",
        }}
      />

      <Stack
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          p: 4,
          color: "#fff",
          justifyContent: "space-between",
        }}
      >

        <Stack spacing={1}>

          <Chip
            icon={<BoltRoundedIcon />}
            label="Oscar OMMS"
            sx={{
              width: "fit-content",
              bgcolor: "rgba(255,255,255,.18)",
              color: "#fff",
            }}
          />

          <Typography
            variant="h4"
            fontWeight={900}
          >
            {language === "en"
              ? "Forklift Maintenance Management System"
              : "نظام إدارة صيانة الرافعات الشوكية"}
          </Typography>

          <Typography sx={{ opacity: .9 }}>
            {today}
          </Typography>

        </Stack>

        <Stack
          direction="row"
          spacing={2}
        >
          <Button
            variant="contained"
            startIcon={<BuildRoundedIcon />}
          >
            {language === "en"
              ? "Work Order"
              : "أمر عمل"}
          </Button>

          <Button
            variant="outlined"
            startIcon={<AddRoundedIcon />}
          >
            {language === "en"
              ? "Forklift"
              : "إضافة رافعة"}
          </Button>

          <Button
            variant="text"
            startIcon={<AssessmentRoundedIcon />}
            sx={{ color: "#fff" }}
          >
            {language === "en"
              ? "Reports"
              : "التقارير"}
          </Button>

        </Stack>

      </Stack>
    </Paper>
  );
}