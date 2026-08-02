import {
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";

import FactoryImage from "../../../assets/images/oscar-factory.png";
import HeroStats from "./HeroStats";

import type { AppLanguage } from "../../../theme/theme";

type HeroBannerProps = {
  language: AppLanguage;
};

export default function HeroBanner({
  language,
}: HeroBannerProps) {
  const today = new Date().toLocaleDateString(
    language === "en" ? "en-US" : "ar-SA",
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <Paper
      elevation={0}
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 5,
        p: { xs: 3, md: 4 },
        minHeight: 470,
        display: "flex",
        alignItems: "center",
        color: "#fff",
        boxShadow:
          "0 20px 60px rgba(31,41,55,.25)",

        backgroundImage: `url(${FactoryImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg,rgba(15,23,42,.58) 0%,rgba(91,33,182,.38) 55%,rgba(249,115,22,.28) 100%)",
          zIndex: 1,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 360,
          height: 360,
          borderRadius: "50%",
          right: -120,
          top: -80,
          bgcolor: "rgba(255,255,255,.08)",
          backdropFilter: "blur(20px)",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 260,
          height: 260,
          borderRadius: "50%",
          left: -70,
          bottom: -100,
          bgcolor: "rgba(255,255,255,.05)",
        }}
      />

      <Stack
        spacing={2.5}
        sx={{
          position: "relative",
          zIndex: 2,
          maxWidth: 760,
          pb: 18,
        }}
      >
        <Chip
          icon={<BoltRoundedIcon />}
          label="Oscar OMMS"
          sx={{
            width: "fit-content",
            bgcolor: "rgba(255,255,255,.14)",
            color: "#fff",
            backdropFilter: "blur(12px)",
            fontWeight: 700,

            "& .MuiChip-icon": {
              color: "#FFD54F",
            },
          }}
        />

        <Typography
          variant="overline"
          sx={{
            color: "rgba(255,255,255,.88)",
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          {language === "en"
            ? "Good Morning 👋"
            : "صباح الخير 👋"}
        </Typography>

        <Typography
          variant="h4"
          fontWeight={800}
          lineHeight={1.15}
        >
          {language === "en"
            ? "Forklift Maintenance Management System"
            : "نظام إدارة صيانة الرافعات الشوكية"}
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
        >
          <CalendarMonthRoundedIcon fontSize="small" />

          <Typography sx={{ opacity: .9 }}>
            {today}
          </Typography>
        </Stack>

        <Typography
          sx={{
            fontSize: 17,
            opacity: .92,
            maxWidth: 650,
            lineHeight: 1.7,
          }}
        >
          {language === "en"
            ? "Monitor fleet performance, preventive maintenance, work orders and maintenance costs through one intelligent platform."
            : "راقب أداء الأسطول والصيانة الوقائية وأوامر العمل وتكاليف الصيانة من خلال منصة ذكية متكاملة."}
        </Typography>

        <Divider
          sx={{
            bgcolor: "rgba(255,255,255,.15)",
          }}
        />

        <Stack
          direction="row"
          spacing={2}
          flexWrap="wrap"
        >
                    <Button
            variant="contained"
            size="large"
            startIcon={<BuildRoundedIcon />}
            sx={{
              px: 3,
              py: 1.1,
              borderRadius: 3,
              bgcolor: "#fff",
              color: "#5B21B6",
              fontWeight: 700,
              "&:hover": {
                bgcolor: "#F3F4F6",
              },
            }}
          >
            {language === "en"
              ? "New Work Order"
              : "أمر عمل جديد"}
          </Button>

          <Button
            variant="outlined"
            size="large"
            startIcon={<AddRoundedIcon />}
            sx={{
              px: 3,
              py: 1.1,
              borderRadius: 3,
              color: "#fff",
              borderColor: "rgba(255,255,255,.35)",
              "&:hover": {
                borderColor: "#fff",
                bgcolor: "rgba(255,255,255,.08)",
              },
            }}
          >
            {language === "en"
              ? "Add Forklift"
              : "إضافة رافعة"}
          </Button>

          <Button
            variant="outlined"
            size="large"
            startIcon={<AssessmentRoundedIcon />}
            sx={{
              px: 3,
              py: 1.1,
              borderRadius: 3,
              color: "#fff",
              borderColor: "rgba(255,255,255,.35)",
              "&:hover": {
                borderColor: "#fff",
                bgcolor: "rgba(255,255,255,.08)",
              },
            }}
          >
            {language === "en"
              ? "Reports"
              : "التقارير"}
          </Button>
        </Stack>
      </Stack>

      <Box
        sx={{
          position: "absolute",
          left: 32,
          right: 32,
          bottom: 24,
          zIndex: 2,
        }}
      >
        <HeroStats language={language} />
      </Box>
    </Paper>
  );
}