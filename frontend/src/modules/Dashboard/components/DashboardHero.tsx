import {
  Box,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import PrecisionManufacturingRoundedIcon from "@mui/icons-material/PrecisionManufacturingRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";

import HeroFactoryImage from "../../../assets/images/hero-factory.png";

import type { AppLanguage } from "../../../theme/theme";

type Props = {
  language: AppLanguage;
};

export default function DashboardHero({
  language,
}: Props) {
  const rtl = language === "ar";

  const features = [
    {
      title: rtl ? "الرافعات" : "Forklifts",
      desc: rtl ? "إدارة جميع الرافعات" : "Manage all forklifts",
      icon: <PrecisionManufacturingRoundedIcon />,
      color: "#8B5CF6",
    },
    {
      title: rtl ? "الصيانة" : "Maintenance",
      desc: rtl ? "خطط وجدولات الصيانة" : "Maintenance schedules",
      icon: <BuildRoundedIcon />,
      color: "#3B82F6",
    },
    {
      title: rtl ? "أوامر العمل" : "Work Orders",
      desc: rtl ? "متابعة جميع الأوامر" : "Track all orders",
      icon: <AssignmentRoundedIcon />,
      color: "#F59E0B",
    },
    {
      title: rtl ? "التقارير" : "Reports",
      desc: rtl ? "تقارير وتحليلات دقيقة" : "Detailed analytics",
      icon: <AssessmentRoundedIcon />,
      color: "#10B981",
    },
  ];

  return (
    <Paper
      elevation={0}
      dir={rtl ? "rtl" : "ltr"}
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 6,
        height: 390,
        bgcolor: "#101827",
        boxShadow: "0 30px 70px rgba(15,23,42,.18)",
        display: "flex",
        flexDirection: "row",
      }}
    >
      {/* 1. قسم النصوص والمحتوى (سيكون أول عنصر من اليمين في RTL تلقائياً) */}
      <Stack
        spacing={2}
        sx={{
          width: "50%",
          height: "100%",
          p: 4,
          justifyContent: "center",
          alignItems: "flex-start",
          boxSizing: "border-box",
          zIndex: 2,
        }}
      >
        <Typography
          sx={{
            color: "#FBBF24",
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          {rtl ? "مرحباً بك" : "Welcome Back"}
        </Typography>

        <Typography
          sx={{
            color: "#fff",
            fontWeight: 900,
            fontSize: { xs: 22, md: 30 },
            lineHeight: 1.2,
          }}
        >
          {rtl
            ? "نظام إدارة الرافعات الشوكية والصيانة"
            : "Forklift Maintenance Management System"}
        </Typography>

        <Typography
          sx={{
            color: "#fff",
            fontWeight: 700,
            fontSize: 18,
          }}
        >
          {rtl ? "مصنع دهانات أوسكار" : "Oscar Paints Factory"}
        </Typography>

        <Typography
          sx={{
            color: "rgba(255,255,255,.7)",
            fontSize: 13,
            lineHeight: 1.6,
          }}
        >
          {rtl
            ? "إدارة الرافعات الشوكية وأعمال الصيانة وأوامر العمل من خلال لوحة تحكم احترافية متكاملة."
            : "Manage forklifts, maintenance operations, and work orders through an integrated professional dashboard."}
        </Typography>

        {/* البطاقات الأربع */}
        <Box
          sx={{
            mt: 1,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 1.5,
            width: "100%",
          }}
        >
          {features.map((item) => (
            <Box
              key={item.title}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                p: 1.5,
                borderRadius: 4,
                bgcolor: "rgba(255,255,255,.04)",
                border: "1px solid rgba(255,255,255,.07)",
                backdropFilter: "blur(10px)",
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  bgcolor: `${item.color}22`,
                  color: item.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 1,
                }}
              >
                {item.icon}
              </Box>

              <Typography
                sx={{
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 12,
                  mb: 0.5,
                  whiteSpace: "nowrap",
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  color: "rgba(255,255,255,.4)",
                  fontSize: 9.5,
                  lineHeight: 1.2,
                }}
              >
                {item.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Stack>

      {/* 2. قسم الصورة مع القَصة المنحنية (سيكون ثاني عنصر من اليسار في RTL تلقائياً) */}
      <Box
        sx={{
          width: "50%",
          height: "100%",
          position: "relative",
          overflow: "hidden",
          // استخدام clipPath لإنشاء القصة المنحنية المتداخلة بأسلوب ناعم
          clipPath: rtl
            ? "ellipse(100% 100% at 0% 50%)"
            : "ellipse(100% 100% at 100% 50%)",
        }}
      >
        <Box
          component="img"
          src={HeroFactoryImage}
          alt="Oscar Paints Factory"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        {/* ظل متدرج لإدماج حواف الصورة بالخلفية */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: rtl
              ? "linear-gradient(to right, rgba(16,24,39,0.3) 0%, rgba(16,24,39,0) 100%)"
              : "linear-gradient(to left, rgba(16,24,39,0.3) 0%, rgba(16,24,39,0) 100%)",
          }}
        />
      </Box>

      {/* الخط البنفسجي السفلي */}
      <Box
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 4,
          background:
            "linear-gradient(90deg, #7C3AED 0%, #8B5CF6 50%, #A855F7 100%)",
        }}
      />
    </Paper>
  );
}