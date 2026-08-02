import { Box, Typography } from "@mui/material";
import logo from "../../../assets/logo/logo.png";

type SidebarHeaderProps = {
  language: "ar" | "en";
};

export default function SidebarHeader({
  language,
}: SidebarHeaderProps) {
  return (
    <Box
      sx={{
        px: 3,
        py: 3,
        textAlign: "center",
      }}
    >
      <Box
        component="img"
        src={logo}
        alt="Oscar Paints"
        sx={{
          width: 78,
          height: 78,
          mx: "auto",
          mb: 1.5,
          objectFit: "contain",
          filter: "drop-shadow(0 10px 22px rgba(0,0,0,.35))",
        }}
      />

      <Typography
        sx={{
          fontWeight: 800,
          fontSize: 20,
          lineHeight: 1.2,
          color: "#111827",
        }}
      >
        {language === "ar"
          ? "مصنع دهانات أوسكار"
          : "Oscar Paints Factory"}
      </Typography>

      <Typography
        sx={{
          mt: .4,
          color: "#64748B",
          fontSize: 12,
          letterSpacing: 1.5,
          textTransform: "uppercase",
        }}
      >
        OSCAR PAINTS FACTORY
      </Typography>

      <Box
        sx={{
          width: 70,
          height: 3,
          borderRadius: 20,
          mx: "auto",
          mt: 2,
          background:
            "linear-gradient(90deg,#6C63FF,#FF9800)",
        }}
      />
    </Box>
  );
}