import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";

import type { AppLanguage } from "../../../theme/theme";

type HeroBannerProps = {
  language: AppLanguage;
};

export default function HeroBanner({
  language,
}: HeroBannerProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 6,
        p: { xs: 4, md: 5 },
        minHeight: 320,
        display: "flex",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#0F172A 0%,#0B5FFF 45%,#2563EB 100%)",
        color: "#fff",
      }}
    >
      {/* Background Effects */}

      <Box
        sx={{
          position: "absolute",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: "rgba(255,255,255,.08)",
          top: -220,
          right: -140,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255,255,255,.06)",
          bottom: -150,
          left: -100,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at top right,rgba(255,255,255,.20),transparent 38%)",
        }}
      />

      <Stack
        spacing={3}
        sx={{
          position: "relative",
          zIndex: 2,
          maxWidth: 720,
        }}
      >
        <Chip
          icon={<BoltRoundedIcon />}
          label={
            language === "en"
              ? "Oscar OMMS"
              : "Oscar OMMS"
          }
          sx={{
            width: "fit-content",
            bgcolor: "rgba(255,255,255,.15)",
            color: "#fff",
            backdropFilter: "blur(12px)",
            fontWeight: 700,
            "& .MuiChip-icon": {
              color: "#FFD54F",
            },
          }}
        />

        <Typography
          variant="h3"
          fontWeight={800}
          lineHeight={1.15}
        >
          {language === "en"
            ? "Forklift Maintenance Management System"
            : "نظام إدارة صيانة الرافعات الشوكية"}
        </Typography>

        <Typography
          sx={{
            fontSize: 18,
            opacity: .92,
            maxWidth: 620,
            lineHeight: 1.8,
          }}
        >
          {language === "en"
            ? "Monitor fleet performance, preventive maintenance, work orders and maintenance costs through one integrated platform."
            : "راقب أداء الأسطول والصيانة الوقائية وأوامر العمل وتكاليف الصيانة من خلال منصة موحدة وحديثة."}
        </Typography>

        <Stack
          direction="row"
          spacing={1.5}
          flexWrap="wrap"
        >
          <Chip
            icon={<TrendingUpRoundedIcon />}
            label={
              language === "en"
                ? "Real-Time Dashboard"
                : "لوحة تحكم لحظية"
            }
            sx={{
              bgcolor: "rgba(255,255,255,.14)",
              color: "#fff",
            }}
          />

          <Chip
            icon={<BuildRoundedIcon />}
            label={
              language === "en"
                ? "Preventive Maintenance"
                : "الصيانة الوقائية"
            }
            sx={{
              bgcolor: "rgba(255,255,255,.14)",
              color: "#fff",
            }}
          />

          <Chip
            icon={<AssessmentRoundedIcon />}
            label={
              language === "en"
                ? "Advanced Reports"
                : "تقارير متقدمة"
            }
            sx={{
              bgcolor: "rgba(255,255,255,.14)",
              color: "#fff",
            }}
          />
        </Stack>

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
              px: 3.5,
              py: 1.3,
              borderRadius: 3,
              bgcolor: "#fff",
              color: "#0B5FFF",
              fontWeight: 700,
              "&:hover": {
                bgcolor: "#F3F6FB",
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
              px: 3.5,
              py: 1.3,
              borderRadius: 3,
              color: "#fff",
              borderColor: "rgba(255,255,255,.45)",
              backdropFilter: "blur(10px)",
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
              px: 3.5,
              py: 1.3,
              borderRadius: 3,
              color: "#fff",
              borderColor: "rgba(255,255,255,.45)",
              backdropFilter: "blur(10px)",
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
    </Paper>
  );
}